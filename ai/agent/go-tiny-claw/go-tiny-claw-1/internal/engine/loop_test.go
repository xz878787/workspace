package engine

import (
	"context"
	"errors"
	"reflect"
	"testing"

	"github.com/xz878787/go-tiny-claw-1/internal/schema"
)

type providerFunc func(context.Context, []schema.Message, []schema.ToolDefinition) (*schema.Message, error)

func (f providerFunc) Generate(ctx context.Context, messages []schema.Message, definitions []schema.ToolDefinition) (*schema.Message, error) {
	return f(ctx, messages, definitions)
}

type registryStub struct {
	definitions []schema.ToolDefinition
	execute     func(context.Context, schema.ToolCall) (schema.ToolResult, error)
}

func (r registryStub) GetAvailableTools() []schema.ToolDefinition {
	return r.definitions
}

func (r registryStub) Execute(ctx context.Context, call schema.ToolCall) (schema.ToolResult, error) {
	return r.execute(ctx, call)
}

func TestRunToolRoundTrip(t *testing.T) {
	for _, mode := range []string{"success", "execution error", "reported error"} {
		t.Run(mode, func(t *testing.T) {
			calls := []schema.ToolCall{{ID: "call_1", Name: "read"}, {ID: "call_2", Name: "read"}}
			definitions := []schema.ToolDefinition{{Name: "read"}}
			input := make([]schema.Message, 1, 8)
			input[0] = schema.Message{Role: schema.RoleUser, Content: "read files"}
			requests, executions := 0, 0
			wantOutput := "file content"
			if mode != "success" {
				wantOutput = "Tool error: read failed"
			}

			agent := AgentEngine{
				MaxRounds: 2,
				Tools: registryStub{
					definitions: definitions,
					execute: func(_ context.Context, call schema.ToolCall) (schema.ToolResult, error) {
						if !reflect.DeepEqual(call, calls[executions]) {
							t.Fatalf("unexpected call: %+v", call)
						}
						executions++
						if mode == "execution error" {
							return schema.ToolResult{}, errors.New("read failed")
						}
						if mode == "reported error" {
							return schema.ToolResult{Output: "read failed", IsError: true}, nil
						}
						return schema.ToolResult{Output: "file content"}, nil
					},
				},
				Provider: providerFunc(func(_ context.Context, messages []schema.Message, available []schema.ToolDefinition) (*schema.Message, error) {
					requests++
					if !reflect.DeepEqual(available, definitions) {
						t.Fatalf("unexpected tool definitions: %+v", available)
					}
					if requests == 1 {
						return &schema.Message{Role: schema.RoleAssistant, ToolCalls: calls}, nil
					}
					if len(messages) != 4 || !reflect.DeepEqual(messages[1].ToolCalls, calls) {
						t.Fatalf("missing tool call history: %+v", messages)
					}
					for i, call := range calls {
						want := schema.Message{Role: schema.RoleTool, Content: wantOutput, ToolCallID: call.ID}
						if !reflect.DeepEqual(messages[i+2], want) {
							t.Fatalf("unexpected tool result: %+v", messages[i+2])
						}
					}
					return &schema.Message{Role: schema.RoleAssistant, Content: "done"}, nil
				}),
			}

			history, err := agent.Run(context.Background(), input)
			if err != nil || len(history) != 5 || history[4].Content != "done" || requests != 2 || executions != 2 {
				t.Fatalf("history=%+v, error=%v, requests=%d, executions=%d", history, err, requests, executions)
			}
			if input[:cap(input)][1].Role != "" {
				t.Fatal("Run changed the caller's history backing array")
			}
		})
	}
}

func TestRunDirectAnswer(t *testing.T) {
	agent := AgentEngine{
		MaxRounds: 1,
		Tools:     registryStub{},
		Provider: providerFunc(func(context.Context, []schema.Message, []schema.ToolDefinition) (*schema.Message, error) {
			return &schema.Message{Role: schema.RoleAssistant, Content: "hello"}, nil
		}),
	}
	history, err := agent.Run(context.Background(), []schema.Message{{Role: schema.RoleUser, Content: "hi"}})
	if err != nil || len(history) != 2 || history[1].Content != "hello" {
		t.Fatalf("history=%+v, error=%v", history, err)
	}
}

func TestRunStops(t *testing.T) {
	modelErr := errors.New("model unavailable")
	for _, mode := range []string{"model error", "nil response", "round limit", "invalid limit", "cancel before request", "cancel in model", "cancel in tool"} {
		t.Run(mode, func(t *testing.T) {
			ctx, cancel := context.WithCancel(context.Background())
			defer cancel()
			requests, executions := 0, 0
			agent := AgentEngine{
				MaxRounds: 1,
				Provider: providerFunc(func(context.Context, []schema.Message, []schema.ToolDefinition) (*schema.Message, error) {
					requests++
					switch mode {
					case "model error":
						return nil, modelErr
					case "nil response":
						return nil, nil
					case "cancel in model":
						cancel()
					}
					return &schema.Message{Role: schema.RoleAssistant, ToolCalls: []schema.ToolCall{{ID: "1"}, {ID: "2"}}}, nil
				}),
				Tools: registryStub{execute: func(context.Context, schema.ToolCall) (schema.ToolResult, error) {
					executions++
					if mode == "cancel in tool" {
						cancel()
					}
					return schema.ToolResult{Output: "ok"}, nil
				}},
			}
			if mode == "invalid limit" {
				agent.MaxRounds = 0
			}
			if mode == "cancel before request" {
				cancel()
			}

			history, err := agent.Run(ctx, []schema.Message{{Role: schema.RoleUser, Content: "task"}})
			if err == nil {
				t.Fatal("expected an error")
			}
			switch mode {
			case "model error":
				if !errors.Is(err, modelErr) || len(history) != 1 {
					t.Fatalf("history=%+v, error=%v", history, err)
				}
			case "round limit":
				if !errors.Is(err, ErrMaxRounds) || requests != 1 || executions != 2 || len(history) != 4 {
					t.Fatalf("history=%+v, error=%v, requests=%d, executions=%d", history, err, requests, executions)
				}
			case "invalid limit":
				if requests != 0 || executions != 0 {
					t.Fatal("work started with an invalid round limit")
				}
			case "cancel before request", "cancel in model", "cancel in tool":
				if !errors.Is(err, context.Canceled) {
					t.Fatalf("expected cancellation, got %v", err)
				}
				if mode == "cancel before request" && requests != 0 {
					t.Fatal("model called after cancellation")
				}
				if mode == "cancel in model" && executions != 0 {
					t.Fatal("tool called after cancellation")
				}
				if mode == "cancel in tool" && executions != 1 {
					t.Fatal("additional tool called after cancellation")
				}
			}
		})
	}
}

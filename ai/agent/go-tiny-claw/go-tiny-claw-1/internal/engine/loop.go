package engine

import (
	"context"
	"errors"
	"fmt"

	"github.com/xz878787/go-tiny-claw-1/internal/provider"
	"github.com/xz878787/go-tiny-claw-1/internal/schema"
	"github.com/xz878787/go-tiny-claw-1/internal/tools"
)

var ErrMaxRounds = errors.New("agent exceeded maximum model rounds")

type AgentEngine struct {
	Provider  provider.LLMProvider
	Tools     tools.Registry
	MaxRounds int
}

func (e *AgentEngine) Run(ctx context.Context, messages []schema.Message) ([]schema.Message, error) {
	if e.MaxRounds <= 0 {
		return messages, errors.New("maximum model rounds must be positive")
	}

	history := append([]schema.Message(nil), messages...)
	for round := 0; round < e.MaxRounds; round++ {
		if err := ctx.Err(); err != nil {
			return history, err
		}

		response, err := e.Provider.Generate(ctx, history, e.Tools.GetAvailableTools())
		if ctx.Err() != nil {
			return history, ctx.Err()
		}
		if err != nil {
			return history, fmt.Errorf("generate model response: %w", err)
		}
		if response == nil {
			return history, errors.New("model returned an empty response")
		}

		history = append(history, *response)
		if len(response.ToolCalls) == 0 {
			return history, nil
		}

		for _, call := range response.ToolCalls {
			if err := ctx.Err(); err != nil {
				return history, err
			}

			result, err := e.Tools.Execute(ctx, call)
			if ctx.Err() != nil {
				return history, ctx.Err()
			}

			output := result.Output
			if err != nil {
				output = fmt.Sprintf("Tool error: %v", err)
			} else if result.IsError {
				output = "Tool error: " + output
			}
			history = append(history, schema.Message{
				Role:       schema.RoleTool,
				Content:    output,
				ToolCallID: call.ID,
			})
		}
	}

	return history, ErrMaxRounds
}

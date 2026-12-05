package provider

import (
	"context"

	"github.com/xz878787/go-tiny-claw-1/internal/schema"
)

// 提供llm ， 实现一个 ， execute
// 定义了与大模型通信的统一契约
type LLMProvider interface {
	Generate(ctx context.Context, messages []schema.Message, availableTools []schema.ToolDefinition) (*schema.Message, error)
}

package schema

import (
	"encoding/json"
)

// 定义系统的统一血液
// 在 Harness 中， 各个数组(大模型、工具、主循环)  之间传递数据就是上下文
// 由于市面上不同的大模型， api 格式有差别。 定义一套属于 go-tiny-claw 的标准数据结构，
// 统一的消息与工具调用类型定义
// 定义消息的角色
// 确定了微型os的通信协议

type Role string

const (
	RoleUser      Role = "user"
	RoleAssistant Role = "assistant"
	RoleSystem    Role = "system"
	RoleTool      Role = "tool"
)

type Message struct {
	Role       Role       `json:"role"`
	Content    string     `json:"content"`
	ToolCalls  []ToolCall `json:"tool_calls,omitempty"`
	ToolCallID string     `json:"tool_call_id,omitempty"`
}

type ToolCall struct {
	ID   string `json:"id"`
	Name string `json:"name"`
	//存放json
	// 解耦
	Arguments json.RawMessage `json:"arguments"`
}
type ToolResult struct {
	ToolCallID string `json:"tool_call_id"`
	Output     string `json:"output"`
	// 标记是否失败， 供后续的驾驭
	IsError bool `json:"is_error"`
}

type ToolDefinition struct {
	Name        string      `json:"name"`
	Description string      `json:"description"`
	InputSchema interface{} `json:"input_schema,omitempty"`
}

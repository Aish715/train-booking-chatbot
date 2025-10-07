from llama_cpp import Llama

# Initialize model
llm = Llama(
    model_path="deepseek-llm-7b-chat.Q4_K_M.gguf",
    n_ctx=4096,
    n_gpu_layers=20,   # if GPU VRAM is tight
    # or n_gpu_layers=-1  # to put *all layers* on GPU (much faster, but use more VRAM)
)


# Simple loop
print("Chatbot ready! Type 'exit' to quit.")
while True:
    prompt = input("You: ")
    if prompt.lower() == "exit":
        break
    response = llm(prompt)
    print("Bot:", response["choices"][0]["text"].strip())

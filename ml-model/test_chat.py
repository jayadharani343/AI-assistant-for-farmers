from rag_pipeline import ask_question

while True:
    query = input("Ask something: ")
    if query.lower() == "exit":
        break

    answer = ask_question(query)
    print("\nAI:", answer)
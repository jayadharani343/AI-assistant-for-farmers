import os
from langchain_community.embeddings import OllamaEmbeddings
from langchain_community.vectorstores import Chroma
from langchain_community.llms import Ollama
from langchain.chains.retrieval_qa.base import RetrievalQA
# Paths
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "db")

# Load embeddings
embeddings = OllamaEmbeddings(model="llama3")

# Load vector database
vectordb = Chroma(
    persist_directory=DB_PATH,
    embedding_function=embeddings
)

# Create retriever
retriever = vectordb.as_retriever(search_kwargs={"k": 3})

# Load LLM
llm = Ollama(model="llama3")

# Create QA chain
qa_chain = RetrievalQA.from_chain_type(
    llm=llm,
    retriever=retriever,
    chain_type="stuff"
)

def ask_question(query: str):
    response = qa_chain.invoke({"query": query})["result"]
    return response
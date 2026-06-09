import os
from langchain_community.document_loaders import TextLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.embeddings import OllamaEmbeddings
from langchain_community.vectorstores import Chroma

# Paths
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_PATH = os.path.join(BASE_DIR, "data", "farming.txt")
DB_PATH = os.path.join(BASE_DIR, "db")

def main():
    print("🔄 Starting ingestion process...")

    # 1. Load dataset
    if not os.path.exists(DATA_PATH):
        raise FileNotFoundError(f"Dataset not found at {DATA_PATH}")

    loader = TextLoader(DATA_PATH, encoding="utf-8")
    documents = loader.load()

    print(f"✅ Loaded {len(documents)} document(s)")

    # 2. Split into chunks
    text_splitter = RecursiveCharacterTextSplitter(
        chunk_size=500,
        chunk_overlap=50
    )

    chunks = text_splitter.split_documents(documents)

    print(f"✂️ Split into {len(chunks)} chunks")

    # 3. Create embeddings (using Ollama)
    print("🧠 Creating embeddings using Llama 3...")

    embeddings = OllamaEmbeddings(model="llama3")

    # 4. Store in Chroma DB
    print("💾 Storing embeddings in Chroma DB...")

    vectordb = Chroma.from_documents(
        documents=chunks,
        embedding=embeddings,
        persist_directory=DB_PATH
    )

    vectordb.persist()

    print("✅ Ingestion complete!")
    print(f"📂 Database saved at: {DB_PATH}")


if __name__ == "__main__":
    main()
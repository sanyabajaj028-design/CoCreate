from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from sentence_transformers import SentenceTransformer
import warnings

# Suppress warnings for clean output
warnings.filterwarnings('ignore')

# Load advanced model once
print("Loading all-MiniLM-L6-v2 model in background... (This takes a moment upon initial boot)")
model = SentenceTransformer('all-MiniLM-L6-v2')

def match_tfidf(idea_text: str, user_texts: list[str]) -> list[float]:
    """
    Basic TF-IDF + Cosine Similarity Matching.
    Creates a sparse matrix of word frequency to calculate overlap.
    """
    corpus = [idea_text] + user_texts
    vectorizer = TfidfVectorizer(stop_words='english')
    tfidf_matrix = vectorizer.fit_transform(corpus)
    
    idea_vector = tfidf_matrix[0:1]
    user_vectors = tfidf_matrix[1:]
    
    # Calculate cosine similarity between Idea and each User
    similarities = cosine_similarity(idea_vector, user_vectors)[0]
    
    # Return scores as percentages
    return [round(sim * 100, 2) for sim in similarities]

def match_transformers(idea_text: str, user_texts: list[str]) -> list[float]:
    """
    Advanced Sentence Embeddings (all-MiniLM-L6-v2) Matching.
    Converts meaning into 384-dimensional dense vectors for semantic similarity.
    """
    # Generate embeddings
    idea_embedding = model.encode([idea_text])
    user_embeddings = model.encode(user_texts)
    
    # Calculate cosine similarity
    similarities = cosine_similarity(idea_embedding, user_embeddings)[0]
    
    # Return scores as percentages
    return [round(float(sim) * 100, 2) for sim in similarities]

if __name__ == "__main__":
    # Example Dataset
    idea = "Building an AI-based fake news detector using regional NLP."
    user1 = "Python developer with experience in natural language processing and scikit-learn."
    user2 = "Frontend react and tailwind expert focusing on UI UX."
    
    users = [user1, user2]
    
    print("\n--- Example Dataset ---")
    print(f"Idea:   {idea}")
    print(f"User 1: {user1}")
    print(f"User 2: {user2}\n")
    
    print("--- Method 1: TF-IDF + Cosine Similarity ---")
    tfidf_scores = match_tfidf(idea, users)
    print(f"Score for User 1: {tfidf_scores[0]}%")
    print(f"Score for User 2: {tfidf_scores[1]}%\n")
    
    print("--- Method 2: Sentence Embeddings (all-MiniLM-L6-v2) ---")
    transformer_scores = match_transformers(idea, users)
    print(f"Score for User 1: {transformer_scores[0]}%")
    print(f"Score for User 2: {transformer_scores[1]}%")
    
    print("\nConclusion: Method 2 (Transformers) captures semantic meaning significantly better, giving User 1 a high score despite entirely different vocabulary words.")

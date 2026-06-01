import React, { useState } from 'react';

function GameCard({ title, genre, description, rating, image }) {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(0);

  const toggleLike = () => {
    if (liked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }
    setLiked(!liked);
  };

  return (
    <div style={{
      ...styles.card,
      backgroundColor: liked ? '#d5f5e3' : '#fff', // Зелёный при лайке
      borderColor: liked ? '#2ecc71' : '#ddd',
      transform: liked ? 'scale(1.02)' : 'scale(1)',
      transition: 'all 0.3s ease'
    }}>
      <img src={image} alt={title} style={styles.image} />
      
      <h3>{title}</h3>
      <p><strong>Жанр:</strong> {genre}</p>
      <p>{description}</p>
      <p><strong>Рейтинг:</strong> {rating}/10</p>

      <div style={styles.likes}>
        ❤️ <span>{likes}</span>
      </div>

      <button onClick={toggleLike} style={liked ? styles.unlikeBtn : styles.likeBtn}>
        {liked ? 'Убрать из избранного' : 'В избранное'}
      </button>
    </div>
  );
}

const styles = {
  card: {
    border: '2px solid #ddd',
    borderRadius: '12px',
    padding: '15px',
    margin: '10px',
    width: '280px',
    textAlign: 'left',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    fontFamily: 'Arial, sans-serif',
  },
  image: {
    width: '100%',
    borderRadius: '8px',
    marginBottom: '10px'
  },
  likes: {
    fontSize: '1.1rem',
    fontWeight: 'bold',
    color: '#e74c3c',
    margin: '10px 0'
  },
  likeBtn: {
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    padding: '10px 15px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'background 0.3s ease'
  },
  unlikeBtn: {
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    padding: '10px 15px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'background 0.3s ease'
  }
};

// Hover эффект для кнопок — можно вынести в CSS, но пока inline
export default GameCard;
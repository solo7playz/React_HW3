import './App.css';
import GameCard from './GameCard';

const games = [
  {
    id: 1,
    title: "The Witcher 3",
    genre: "RPG",
    description: "Эпическое приключение ведьмака Геральта по миру, полному чудовищ и интриг.",
    rating: "9.8",
    image: "https://avatars.mds.yandex.net/i?id=ce71d262ee49bb20d20b7e4041a71e4297cd1ec1-5323018-images-thumbs&n=13"
  },
  {
    id: 2,
    title: "Cyberpunk 2077",
    genre: "Action RPG",
    description: "Будущее, кибернетика, анархия и борьба за выживание в Найт-Сити.",
    rating: "7.5",
    image: "https://avatars.mds.yandex.net/i?id=68678032041cf676e0609713f517d9d2150857b9-12752514-images-thumbs&n=13"
  },
  {
    id: 3,
    title: "Portal 2",
    genre: "Головоломка",
    description: "Гениальная головоломка с чёрным юмором и порталами.",
    rating: "9.5",
    image: "https://avatars.mds.yandex.net/i?id=5ff22118b2b53befa85fb3d85badb036dc482354-11549787-images-thumbs&n=13"
  },
  {
    id: 4,
    title: "Minecraft",
    genre: "Песочница",
    description: "Строй, выживай, твори — мир из кубиков без границ.",
    rating: "9.0",
    image: "https://avatars.mds.yandex.net/i?id=da41b02f0155178b2a7d99d5099c22347c5c92ca-4146377-images-thumbs&n=13"
  },
  {
    id: 5,
    title: "Red Dead Redemption 2",
    genre: "Action-Adventure",
    description: "История банды Датча в диком западе — красиво, жестоко, эпично.",
    rating: "9.7",
    image: "https://avatars.mds.yandex.net/i?id=949514e78ecb83ff9cbae7a6127f327dafccf106-13215483-images-thumbs&n=13"
  },
  {
    id: 6,
    title: "Stardew Valley",
    genre: "Ферма, RPG",
    description: "Расслабляющая жизнь на ферме, дружба, любовь и рыбалка.",
    rating: "9.2",
    image: "https://avatars.mds.yandex.net/i?id=a9b956d5d09867ea7c33cab78f544324ca547084-5879182-images-thumbs&n=13"
  }
];

function App() {
  return (
    <div style={styles.container}>
      <h1 style={styles.header}>Моя коллекция игр</h1>
      <div style={styles.grid}>
        {games.map(game => (
          <GameCard
            key={game.id}
            title={game.title}
            genre={game.genre}
            description={game.description}
            rating={game.rating}
            image={game.image}
          />
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: '20px',
    backgroundColor: '#f4f6f9',
    minHeight: '100vh',
    fontFamily: 'Arial, sans-serif'
  },
  header: {
    textAlign: 'center',
    color: '#2c3e50',
    marginBottom: '30px'
  },
  grid: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '20px'
  }
};

export default App;
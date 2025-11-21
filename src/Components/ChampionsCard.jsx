import Card from 'react-bootstrap/Card';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const ChampionsCard = ({ champion }) => {
  const navigate = useNavigate();
  const [hover, setHover] = useState(false);

  const handleClick = () => {
    navigate(`/champions/${champion.id}`);
  };
  return (
    <Card
      onClick={handleClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width: "200px",
        cursor: "pointer",
        borderRadius: "12px",
        overflow: "hidden",
        transform: hover ? "scale(1.08)" : "scale(1)",
        transition: "transform 0.3s ease-in-out",
        boxShadow: hover ? "0 8px 20px rgba(0,0,0,0.4)" : "0 4px 10px rgba(0,0,0,0.2)",
        backgroundColor: "rgba(20, 20, 20, 0.7)",
        color: "white",
        marginTop: "20px",
        marginBottom: "20px",
        border: "3px solid #caa24a",
        boxShadow: `
            0 0 10px rgba(202,162,74,0.7),
            0 0 20px rgba(202,162,74,0.5),
            0 0 30px rgba(202,162,74,0.3)
        `,
      }}
    >
      <Card.Img
        variant="top"
        src={`https://ddragon.leagueoflegends.com/cdn/img/champion/loading/${champion.id}_0.jpg`}
        alt={champion.name}
        style={{ objectFit: "cover" }}
      />
      <Card.Body>
        <Card.Title className="text-center">
          {champion.name}
        </Card.Title>
      </Card.Body>
    </Card>
  );
};

export default ChampionsCard;
import Container from 'react-bootstrap/Container';
import ChampionsCard from '../Components/ChampionsCard';
import ChampionsService from '../Services/ChampionsService';
import { useEffect, useState } from 'react';

const ChampionsPage = () => {

    const [champions, setChampions] = useState([]);

    const fetchChampions = async () => {
        try {
            const response = await ChampionsService.getAllChampions();
            const championsData = Object.values(response.data.data);
            setChampions(championsData);
        } catch (error) {
            console.error("Erreur lors du fetch des champions :", error);
        }
    };

    useEffect(() => {
        fetchChampions();
    }, []);

    return (

            <Container
                className="mt-4 d-flex flex-wrap gap-3"
                style={{ position: "relative", zIndex: 1 }}
            >
                <div
                    style={{
                        position: "fixed",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        backgroundColor: "black",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        zIndex: -1,
                    }}
                ></div>

                <div
                    className="d-flex flex-column w-100 justify-content-center align-items-center"
                    style={{ position: "relative", zIndex: 2 }}
                >
                    <h1 className="text-warning text-center mb-4">
                        Les champions de League of Legends
                    </h1>

                    <div className="d-flex flex-wrap gap-3 justify-content-center">
                        {champions.map((champ) => (
                            <ChampionsCard key={champ.id} champion={champ} />
                        ))}
                    </div>
                </div>
            </Container>
    );
};

export default ChampionsPage;

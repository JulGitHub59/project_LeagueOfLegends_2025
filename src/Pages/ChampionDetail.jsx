import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ChampionsService from "../Services/ChampionsService";

const ChampionDetail = () => {
    const { id } = useParams();
    const [champion, setChampion] = useState(null);

    const fetchChampionDetail = async () => {
        try {
            const response = await ChampionsService.getChampionDetail(id);
            setChampion(response.data.data[id]);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchChampionDetail();
    }, [id]);

    if (!champion) {
        return <h2 className="text-white text-center"></h2>;
    }

    return (
        <div
            style={{
                backgroundColor: "black",
                minHeight: "100vh",
                width: "100%",
                padding: "40px 0",
                color: "white"
            }}
        >
            <div style={{ maxWidth: "900px", margin: "0 auto" }}>

                <h1 className="text-warning text-center">{champion.name}</h1>
                <h3 className="text-warning text-center">{champion.title}</h3>

                <img
                    src={`https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${champion.id}_0.jpg`}
                    alt={champion.name}
                    style={{
                        width: "100%",
                        border: "3px solid #caa24a",
                        borderRadius: "12px",
                        boxShadow: `
                        0 0 10px rgba(202,162,74,0.7),
                        0 0 20px rgba(202,162,74,0.5),
                        0 0 30px rgba(202,162,74,0.3)
                        `,
                        marginTop: "20px",
                        marginBottom: "20px",
                    }}
                />

                <h2 className="text-warning mt-4">Histoire</h2>
                <p className="text-warning" style={{ whiteSpace: "pre-line", textAlign: "justify" }}>
                    {champion.lore}
                </p>

            </div>
        </div>
    );
};

export default ChampionDetail;

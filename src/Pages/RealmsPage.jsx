import Container from 'react-bootstrap/Container';
import RealmsService from '../Services/RealmsService';
import RealmsCard from '../Components/RealmsCard';
import { useEffect, useState } from 'react';

const RealmsPage = () => {
    const [realms, setRealms] = useState([]);

    const fetchRealms = async () => {
        try {
            const response = await RealmsService.getAllRealms();

            const realmsData = Object.entries(response.data).map(([name, data]) => ({
                id: name,
                ...data,
            }));

            setRealms(realmsData);

        } catch (error) {
            console.error("Erreur lors du fetch des realms :", error);
        }
    };

    useEffect(() => {
        fetchRealms();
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
            />

            <div
                className="d-flex flex-column w-100 justify-content-center align-items-center"
                style={{ position: "relative", zIndex: 2 }}
            >
                <h1 className="text-warning text-center mb-4">
                    Les régions de League of Legends
                </h1>

                <div className="d-flex flex-wrap gap-3 justify-content-center">
                    {realms.map((realm) => (
                        <RealmsCard key={realm.id} realm={realm} />
                    ))}
                </div>
            </div>
        </Container>
    );
};

export default RealmsPage;

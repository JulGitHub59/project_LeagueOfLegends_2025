import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import RealmsService from "../Services/RealmsService";

const RealmDetail = () => {
    const { id } = useParams();
    const [realm, setRealm] = useState(null);

    const fetchChampionDetail = async () => {
        try {
            const response = await RealmsService.getRealmDetail(id);
            setRealm(response);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchChampionDetail();
    }, [id]);

    if (!realm) return <h2 className="text-white"></h2>;

    return (
        <div style={{ background: "black", color: "white", padding: "40px" }}>
            <h1 className="text-center text-warning">{id}</h1>

            <img
                src={realm.image}
                alt={id}
                style={{
                    width: "60%",
                    display: "block",           
                    margin: "50px auto",         
                    border: "3px solid #caa24a",
                    borderRadius: "12px",
                    boxShadow: `
                    0 0 10px rgba(202,162,74,0.7),
                    0 0 20px rgba(202,162,74,0.5),
                    0 0 30px rgba(202,162,74,0.3)
                    `,
                }}
            />

            <h2 className="text-warning">Histoire</h2>
            <p className="text-warning" style={{ whiteSpace: "pre-line" }}>{realm.description}</p>
        </div>
    );
};

export default RealmDetail;

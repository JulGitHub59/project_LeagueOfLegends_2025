import axios from "axios";

function getAllRealms() {
    return axios.get("assets/regions.json");
}

async function getRealmDetail(id) {
    const response = await axios.get("/assets/regions.json");
    return response.data[id];
}

export default {
    getAllRealms,
    getRealmDetail
};

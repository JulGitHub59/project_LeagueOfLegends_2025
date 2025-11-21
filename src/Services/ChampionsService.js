import axios from "axios";

function getAllChampions() {
    return axios.get("https://ddragon.leagueoflegends.com/cdn/14.4.1/data/fr_FR/champion.json");
}

function getChampionDetail(id) {
    return axios.get( "https://ddragon.leagueoflegends.com/cdn/15.22.1/data/fr_FR/champion/"+ id + ".json");
}

export default {
    getAllChampions, 
    getChampionDetail  
}

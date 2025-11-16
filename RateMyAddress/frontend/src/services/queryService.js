import axios from "axios";
const baseUrl = "/api/queries";

//////// if adding authorization
// let token = null;
// const setToken = (newToken) => {
//     token = `Bearer ${newToken}`;
// };

const get = async (id) => {
    const req = await axios.get(`${baseUrl}/${id}`);
    return req.data;
};

const create = async (address, amenities, score, userID) => {
    const req = await axios.post(baseUrl, {
        address: address,
        amenities: amenities,
        score: score,
        userID: userID,
    });
    return req.data;
};

const remove = async (id) => {
    await axios.delete(`${baseUrl}/${id}`);
};

export default { get, create, remove };

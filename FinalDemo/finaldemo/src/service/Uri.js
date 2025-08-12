import axios from 'axios';


export default {

  getUserById(userId) {
    return axios.get(`/user/${userId}`);
  },

  registerUser(register) {
    return axios.post('/register', register);
  },

  deleteUserById(userId) {
    return axios.delete(`/delete/${userId}`);
  },

};

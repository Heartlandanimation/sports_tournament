import axios from'axios'

export default {

    createTeam(teamBody) {
        return axios.post('/register', teamBody)
    },

    getTeam(){
        return axios.get('/teams')
    }


}
import axios from 'axios'

export default {

    createTournament(tournamentBody) {
        return axios.post('/tournament', tournamentBody)
    },

    getTournament(){
        return axios.get('/tournament')
    }


}
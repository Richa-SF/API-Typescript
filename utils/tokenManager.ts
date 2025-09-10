import axios from "axios";
class tokenManager{
    private baseUrl
 constructor(){
    this.baseUrl='https://restful-booker.herokuapp.com/auth'

 }
async getToken():Promise<string>{
    const data= {
    "username" : "admin",
    "password" : "password123"
};
const res= await axios.post(this.baseUrl,data,{headers:{'Content-Type':'application/json'}});
return res.data.token;
}
}
export default tokenManager;
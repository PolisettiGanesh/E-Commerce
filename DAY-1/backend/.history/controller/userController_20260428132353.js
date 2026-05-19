
export function signup(req,res){
    const data = req.body;
    console.log(data);
    res.send("user account created !");
}
export function getAllUsers(req,res){
    res.send('All users Fetched !');

}



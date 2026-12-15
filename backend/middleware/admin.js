
export default function isAdmin(req,res,next){
if(req.user.role!="admin"){
     res.status(403).json({
            message:"Access Denied"
        })
}

next()
}
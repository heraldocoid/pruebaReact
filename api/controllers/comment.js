import {db} from "../connect.js";
import jwt from "jsonwebtoken";

export const getComments = (req, res) => {
    
    const q = "SELECT c.*, u.ID AS userId, u.NAME, u.PROFILE_PIC FROM COMMENTS AS c JOIN USERS AS u ON (u.ID = c.USER_ID) WHERE c.POST_ID = 28 ORDER BY c.CREATED_AT DESC;";

    db.query(q, [req.query.postId], (err, data) => {
        if (err) return res.status(500).json(err);
        return res.status(200).json(data);
    });
    
}


export const addComment = (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json({ message: "Not logged in" });

  jwt.verify(token, "secretkey", (err, userInfo) => {
    if (err) return res.status(403).json({ message: "Token is not valid" });

    const q = "INSERT INTO comments (`DESCRIPTION`,`USER_ID`,`POST_ID`) VALUES (?)";

    const values = [
        req.body.desc,
        userInfo.id,
        req.body.postId
    ];

    db.query(q, [values], (err, data) => {
      if (err) return res.status(500).json(err);
      return res.status(200).json("Comment has been created");
    });
  });
};
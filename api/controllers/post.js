import { format } from "mysql2";
import {db} from "../connect.js";
import jwt from "jsonwebtoken";
import moment from "moment";

export const getPosts = (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json({ message: "Not logged in" });

  jwt.verify(token, "secretkey", (err, userInfo) => {
    if (err) return res.status(403).json({ message: "Token is not valid" });

    const q = "SELECT p.*, u.ID AS userId, u.NAME, u.PROFILE_PIC FROM POSTS AS p JOIN USERS AS u ON (u.ID = p.USER_ID) LEFT JOIN RELATIONSHIPS AS r ON (p.USER_ID = r.FOLLOWED_USER_ID) WHERE r.FOLLOWER_USER_ID =? OR p.USER_ID =? ORDER BY p.CREATED_AT DESC;";

    db.query(q, [userInfo.id, userInfo.id], (err, data) => {
      if (err) return res.status(500).json(err);
      return res.status(200).json(data);
    });
  });
};

export const addPost = (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json({ message: "Not logged in" });

  jwt.verify(token, "secretkey", (err, userInfo) => {
    if (err) return res.status(403).json({ message: "Token is not valid" });

    const q = "INSERT INTO posts (`DESCRIPTION`,`IMG`,`USER_ID`) VALUES (?)";

    const values = [
        req.body.desc,
        req.body.img,
        userInfo.id
    ];

    db.query(q, [values], (err, data) => {
      if (err) return res.status(500).json(err);
      return res.status(200).json("Post has been created");
    });
  });
};
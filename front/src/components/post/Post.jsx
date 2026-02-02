import "./post.scss";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import FavoriteOutlinedIcon from "@mui/icons-material/FavoriteOutlined";
import TextsmsOutlinedIcon from "@mui/icons-material/TextsmsOutlined";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import { Link } from "react-router-dom";
import Comments from "../comments/Comments";
import { useContext, useState } from "react";
import moment from "moment";
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { makeRequest } from '../../axios';
import { AuthContext } from "../../context/authContext";

const Post = ({ post }) => {
  const [commentOpen, setCommentOpen] = useState(false);
  
  const {currentUser} = useContext(AuthContext);

  const { data = [], isLoading, error } = useQuery({
    queryKey: ["likes", post.ID],
    queryFn: async () => {
      const res = await makeRequest.get("/likes?POST_ID="+post.ID);
      return Array.isArray(res.data) ? res.data : [];
    },
  });

  const queryClient = useQueryClient();

  console.log("POST", post);

  const mutation = useMutation({
    mutationFn: (liked) => {
      if(liked) return makeRequest.delete("/likes?POST_ID=" + post.ID);
      return makeRequest.post("/likes", {POST_ID: post.ID});
    },onSuccess:() => {
      queryClient.invalidateQueries({ queryKey: ['likes'] });
    }
  });

  const handleLike = () =>{
    mutation.mutate(data.includes(currentUser.ID));
  }

  return (
    <div className="post">
      <div className="container">
        <div className="user">
          <div className="userInfo">
            <img src={post.PROFILE_PIC} alt="" />
            <div className="details">
              <Link
                to={`/profile/${post.USER_ID}`}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <span className="name">{post.NAME}</span>
              </Link>
              <span className="date">{moment(post.CREATED_AT).fromNow()}</span>
            </div>
          </div>
          <MoreHorizIcon />
        </div>
        <div className="content">
          <p>{post.DESCRIPTION}</p>
          <img src={"./upload/" + post.IMG} alt="" />
        </div>
        <div className="info">
          <div className="item">
            {isLoading ? "loading" : data.includes(currentUser.ID) ? 
              (<FavoriteOutlinedIcon style={{color:"red"}} onClick={handleLike}/>) : 
              (<FavoriteBorderOutlinedIcon onClick={handleLike}/>)}
            {data?.length} Likes
          </div>
          <div className="item" onClick={() => setCommentOpen(!commentOpen)}>
            <TextsmsOutlinedIcon />
            Comments
          </div>
        </div>
        {commentOpen && <Comments postId={post.ID} />}
      </div>
    </div>

    
  );
};

export default Post;

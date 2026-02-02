import { useContext, useState } from "react";
import "./comments.scss";
import { AuthContext } from "../../context/authContext";
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { makeRequest } from '../../axios';
import moment from "moment";

const Comments = ({postId}) => {
  const { currentUser } = useContext(AuthContext);
  const [desc, setDesc] = useState("");

  // const { isLoading, error, data } = useQuery(["comments"], () =>
  //   makeRequest.get("/comments?postId=" + postId).then((res) => {
  //     return res.data;
  //   })
  // );

  const { data = [], isLoading, error } = useQuery({
    queryKey: ["comments"],
    queryFn: async () => {
      const res = await makeRequest.get("/comments?POST_ID=" + postId);
      return Array.isArray(res.data) ? res.data : [];
    },
  });

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (newComment) => {
      return makeRequest.post('/comments', newComment);
    },onSuccess:() => {
      queryClient.invalidateQueries(["comments"]);
    }
  })


  const handleClick = async(e) => {
    e.preventDefault();
    mutation.mutate({desc, postId});
    setDesc("");
  };
  
  return (
    <div className="comments">
      <div className="write">
        <img src={currentUser.PROFILE_PIC} alt="" />
        <input type="text" placeholder="write a comment" value={desc} onChange={e => setDesc(e.target.value)} />
        <button onClick={handleClick}>Send</button>
      </div>
      {isLoading ? "Loading comments": data.map((comment) => (
        <div className="comment">
          <img src={comment.PROFILE_PIC} alt="" />
          <div className="info">
            <span>{comment.NAME}</span>
            <p>{comment.DESCRIPTION}</p>
          </div>
          <span className="date">{moment(comment.CREATED_AT).fromNow()}</span>
        </div>
      ))}
    </div>


    
  );
};

export default Comments;

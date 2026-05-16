
import useFetch from '../hooks/useFetch'
import Stories from './Stories';
import Posts from './Posts';
import { useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Avatar, Button, Card, CardContent, TextField, Typography } from '@mui/material';

function Feed() {

	const currUserId = 1;

    const {data: posts, loading: postLoading, error: postsError, refetch: refetchPosts} = useFetch( "http://localhost:3002/posts" );

    const {data: users, loading: userLoading} = useFetch("http://localhost:3002/users");

    const {data: requests, refetch: getRequests} = useFetch("http://localhost:3002/followRequests");

    const[newCaption, setNewCaption] = useState("");
	const [postss , setPostss] = useState([]);

	const userMap = useMemo(() => {
		const map = {};
		users?.forEach(user => {

			map[user.id] = user;
		});

		return map;
	}, [users]);

	useEffect(() => {
		if (posts) setPostss(posts);
	}, [posts]);

	// LIKE POST
    const likePost = useCallback(async (post) => {

		const likes = post.likes || [];

		let updatedLikes;

		if (likes.includes(currUserId)) {

			updatedLikes = likes.filter(id => id !== currUserId);
		} else {

			updatedLikes = [...likes, currUserId];
		}

		setPostss(prevPosts => 
			prevPosts.map(p => {
				if( p.id === post.id) {
					return {...p, likes: updatedLikes};

				} else {
					return p;
				};
			})
		);

		await fetch(`http://localhost:3002/posts/${post.id}`, {
			method: "PATCH",
			headers: {
			"Content-Type": "application/json"
			},
			body: JSON.stringify({ likes: updatedLikes })
		});

    },[currUserId]);

	const mergedPosts = useMemo(() => {
        return postss?.map(post => ({
            ...post,
            user: userMap[post.userId]
        }));
    }, [postss, userMap]);

    if(postLoading || userLoading) return <p className="p-3">Loading Feeds...</p>;
    if(postsError) return <p className="p-3 text-danger">Error: {postsError}</p>;


	// ADD POST
    const addPost = async () =>{

      	if(!newCaption) return;

		const newPost = {
			userId:1,
			image: `https://picsum.photos/500/${Math.floor(Math.random() * 400)}`,
			caption: newCaption,
			likes: [],
			createdAt: new Date().toISOString()
		};

		await fetch('http://localhost:3002/posts', {
			method: 'POST',
			headers: {
			"Content-Type": "application/json"
			},
			body: JSON.stringify(newPost)
		});

      	setNewCaption("");
    };



    const acceptRequest = async (id) => {
		await fetch(`http://localhost:3002/followRequests/${id}`, {
			method: "DELETE"
		});

    	getRequests();
    };

    const declineRequest = async (id) => {
      	await fetch(`http://localhost:3002/followRequests/${id}`, {
        	method: "DELETE"
      	});

    	getRequests();
    };

  return (
    <div className='p-3'>

      	{/*  ADD POST */}
      	<Card className='mb-3 shadow-sm'>

			<CardContent className='d-flex  gap-3'>

				<TextField
					fullWidth
					size='small'
					label= "Write a caption..."
					variant='outlined'
					value={newCaption}
					onChange={(e) => setNewCaption(e.target.value)}
				/>

				<div className='d-flex justify-content-end'>
					<Button
						variant='contained'
						onClick={addPost}
						disabled={!newCaption.trim()}
					>
						Post
					</Button>
				</div>

			</CardContent>

		</Card>

      	<Stories/>

		{/* {FOLLOW REQUESTS} */}

		<Typography variant="h6" className="mt-4 mb-3">🔔 Follow Requests</Typography>

		{  requests?.length === 0 ? (
			<Typography>No requests</Typography>
		) : (
			requests?.map((req) => (
			<Card key={req.id} className=" mb-2 shadow-sm">

				<CardContent className="d-flex justify-content-between align-items-center">

					<div className="d-flex align-items-center gap-3">
						<Avatar src={req.profilePic} />
						<Typography variant="subtitle1">{req.username}</Typography>

					</div>

					<div className='d-flex gap-2'>
						<Button 
							variant="contained"
							size='small'
							onClick={() => acceptRequest(req.id)}
						>
							Accept
						</Button>

						<Button 
							variant="outlined"
							size='small'
							onClick={() => declineRequest(req.id)}
						>
							Decline
						</Button>
					</div>
				</CardContent>
			</Card>
		))
		)}

		{ mergedPosts?.map((post)=>{
			return <Posts key={post.id} post={post} onLike={likePost}/>
		})}

    </div>
  )
}

export default Feed;
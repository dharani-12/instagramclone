import { BookmarkBorder, ChatBubbleOutlined, Favorite, FavoriteBorder, Send } from "@mui/icons-material";
import {
  Card,
  CardHeader,
  CardMedia,
  CardContent,
  Avatar,
  IconButton
} from "@mui/material";

import React from "react";


function Posts({post, onLike}) {

	const currUserId = 1;

	const isLiked = post.likes?.includes(currUserId);

	return (
		<Card className="mb-4 cardMark">

			<CardHeader
			avatar={<Avatar src={post.user?.profilePic}/>}
			title={post.user?.username}
			/>

			<CardMedia
			component="img"
			image={post.image}
			height='400'
			/>

			<div className="d-flex justify-content-between px-2 mt-2">

				<div>
					<IconButton onClick={() => onLike(post)}>
						{isLiked ? <Favorite color="error"/> : <FavoriteBorder/>}
					</IconButton>

					<IconButton><ChatBubbleOutlined/></IconButton>

					<IconButton><Send/></IconButton>

				</div>

				<IconButton><BookmarkBorder/></IconButton>
			</div>

			<CardContent className="pt-0">
			
			<p className="fw-bold mb-1">
				{post.likes?.length || 0} likes
			</p>

			<p className="mb-1">
				<strong>{post.user?.username}</strong> {post.caption}
			</p>

			<small className="text-muted">View all {post.comments?.length || 0} comments</small>

			</CardContent>
		</Card>
	);
};

export default React.memo(Posts);
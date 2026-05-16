import Avatar from "@mui/material/Avatar";
import useFetch from "../hooks/useFetch"
import React, { useMemo, useState } from "react";
import StoryViewer from "./StoryView";


const StoryItem = React.memo(({ story }) => {
	return (
		<div className="text-center" style={{ width: "70px" }}>
            <div className="storyRing">
                <Avatar
                    src={story.user?.profilePic}
                    sx={{ width: 76, height: 76 }}
                />
            </div>
            <small className="text-truncate d-block">
                {story.user?.username}
            </small>
        </div>
	)
});

function Stories() {
    const {data: stories, error, loading: storiesLoading} = useFetch("http://localhost:3002/stories");
    const {data: users, loading: userLoading} = useFetch("http://localhost:3002/users");

	const [activeIdx, setActiveIdx] = useState(null)

    const userMap = useMemo(() => {
    	const map = Object.create(null);
		users?.forEach(user => {
			map[user.id] = user;
		});
		return map;
    }, [users]);

    const mergedStories = useMemo(() => {
		return stories?.map(story => ({
			...story,
			user: userMap[story.userId] || {}
		}));
    }, [stories, userMap]);

    if(storiesLoading || userLoading) return null;

    if(error) return <p className="p-3 text-danger">Error: {error}</p>;



	return (
		<div className="d-flex gap-3 overflow-auto p-3  rounded  mb-3" style={{ scrollBehavior: "smooth"}}>

			{mergedStories?.map((story, index) => (
				<div key={story.id} onClick={()=> setActiveIdx(index)}>
					<StoryItem story= {story} />
				</div>
				
			))}

			<StoryViewer
				stories={mergedStories}
				activeIndex = {activeIdx}
				setActiveIndex={setActiveIdx}
			/>

		</div>
	);
};

export default Stories;
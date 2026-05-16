import { useEffect, useState } from "react";
import { Avatar, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

function StoryViewer({ stories, activeIndex, setActiveIndex }) {

    const [animate, setAnimate] = useState(false);
    const story = stories?.[activeIndex];

    useEffect(() => {
        if (activeIndex !== null) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }

        return () => {
            document.body.style.overflow = "auto";
        };
    }, [activeIndex]);

    useEffect(() => {
        if (activeIndex === null) return;

        const timer = setTimeout(() => {
            handleNext();
        }, 3000);

        return () => clearTimeout(timer);
    }, [activeIndex]);

    useEffect(() => {
        if (activeIndex === null) return;

        setAnimate(false);

        const timeout = setTimeout(() => {
            setAnimate(true);
        }, 50);

        return () => clearTimeout(timeout);
    }, [activeIndex]);

    const handleNext = () => {
        if (activeIndex < stories.length - 1) {
            setActiveIndex(prev => prev + 1);
        } else {
            setActiveIndex(null);
        }
    };

    const handlePrev = () => {
        setActiveIndex(prev => Math.max(prev - 1, 0));
    };

    if (!stories || activeIndex === null || !story) return null;

    return (
        <div
            className="position-fixed top-0 start-0 w-100 h-100 bg-dark d-flex justify-content-center align-items-center"
            style={{ zIndex: 9999 }}
        >
            {/* Header */}
            <div className="position-absolute top-0 start-0 w-100 d-flex justify-content-between align-items-center p-3 text-white">
                <div className="d-flex align-items-center gap-2">
                    <Avatar src={story.user?.profilePic} />
                    <span>{story.user?.username}</span>
                </div>

                <IconButton onClick={(e) =>{

                    e.preventDefault();
                    setActiveIndex(null)
                }}>
                    <CloseIcon style={{ color: "white" }} />
                </IconButton>
            </div>

            {/* Image */}
            <img
                key={story.id}
                src={story.image}
                alt=""
                className={`img-fluid rounded story-img ${animate? "show" : ""}`}
                style={{ maxHeight: "90vh", zIndex: 1 }}
            />

            {/* Navigation */}
            <div
                className="position-absolute start-0 w-100 d-flex"
                style={{ 
                    top: "60px",
                    height: "calc(100% - 60px)",
                    zIndex: 2 
                }}
            >
                <div
                    className="flex-fill"
                    onClick={handlePrev}
                ></div>
                <div
                    className="flex-fill"
                    onClick={handleNext}
                ></div>
            </div>
        </div>
    );
}

export default StoryViewer;
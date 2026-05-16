import {
  Home,
  Search,
  Explore,
  VideoLibrary,
  Chat,
  FavoriteBorder,
  AddBox,
  Person,
  Menu
} from "@mui/icons-material";
import { useEffect, useState } from "react";
import useFetch from "../hooks/useFetch";

function Sidebar() {

    const {data: user, loading, error} = useFetch('http://localhost:3002/users/1')
    const [active, setActive] = useState("Home")


    return (
        <div className="d-flex flex-column justify-content-around vh-100">

            {/* TOP SECTION */}
            <div className="d-flex flex-column gap-3">

                {/* LOGO */}
                <img
                className="logo-text"
                src="/src/assets/insta-text.png"
                alt="logo"
                style={{ width: "160px" }}
                />

                {/* MENU ITEMS */}
                <div className="d-flex flex-column gap-4 fs-5">

                <div className="d-flex align-items-center gap-3 sidebar-item">
                    <Home /> <span>Home</span>
                </div>

                <div className="d-flex align-items-center gap-3 sidebar-item">
                    <Search /> <span>Search</span>
                </div>

                <div className="d-flex align-items-center gap-3 sidebar-item">
                    <Explore /> <span>Explore</span>
                </div>

                <div className="d-flex align-items-center gap-3 sidebar-item">
                    <VideoLibrary /> <span>Reels</span>
                </div>

                <div className="d-flex align-items-center gap-3 sidebar-item">
                    <Chat /> <span>Messages</span>
                </div>

                <div className="d-flex align-items-center gap-3 sidebar-item">
                    <FavoriteBorder /> <span>Notifications</span>
                </div>

                <div className="d-flex align-items-center gap-3 sidebar-item">
                    <AddBox /> <span>Create</span>
                </div>

                {/*  PROFILE FROM API */}
                <div className="d-flex align-items-center gap-3 sidebar-item">
                    {loading ? (<span>Loading...</span>) : user ?(
                        <>
                        <img
                        src={user.profilePic}
                        alt="profilepic"
                        style={{ width: "28px", height: "28px", borderRadius: "50%" }}
                        />
                        <span>Profile</span>
                        </>

                    ) : (
                        <span>Error loading user</span>
                    )}
                </div>

                </div>
            </div>

            {/* BOTTOM SECTION */}
            <div className="d-flex flex-column gap-3 mb-3">

                <div className="d-flex align-items-center gap-3 sidebar-item">
                <i className="bi bi-threads"></i> <span>Threads</span>
                </div>

                <div className="d-flex align-items-center gap-3 sidebar-item">
                <Menu /> <span>More</span>
                </div>

            </div>
        </div>
    );
}

export default Sidebar;
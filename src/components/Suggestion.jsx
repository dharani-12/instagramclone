import Avatar from "@mui/material/Avatar"
import useFetch from "../hooks/useFetch"


function Suggestion() {

  const {data: users, loading, error} = useFetch("http://localhost:3002/users")

  return (
    <div className="p-4">
    	<h6>Suggestions for you</h6>

		<div className="d-flex flex-column gap-3 mt-3">
			{users?.slice(1, 4).map((user) => (
			<div key={user.id} className="d-flex justify-content-between align-items-center">

				<div className="d-flex align-items-center gap-2">
					<Avatar src={user.profilePic} />
					<span>{user.username}</span>
				</div>

				<button className="btn btn-sm btn-primary">Follow</button>

			</div>
			))}
		</div>
    </div>
  )
}

export default Suggestion;
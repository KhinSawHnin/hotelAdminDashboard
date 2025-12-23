import RoomAddDetailPage from "../rooms/pages/RoomAddDetailPage";
import RoomDetailPage from "../rooms/pages/RoomDetailPage";
import RoomsListPage from "../rooms/pages/RoomsListPage";


const roomRoute=[
    {
        path:"rooms",
        element:<RoomsListPage/>
    },
     {
        path:"rooms-add",
        element:<RoomAddDetailPage/>
    },

    {
         path: "rooms-detail/:id",
        element:<RoomDetailPage/>
    },
]

export default roomRoute;
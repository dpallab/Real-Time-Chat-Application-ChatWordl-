
import Conversation from "../Models/conversationModels.js";
import User from "../Models/userModels.js";


// Search Controller
export const getUserBySearch = async (req, res) => {
    try {
        const search = req.query.search || "";
        const currentUserID = req.user._id;   // ✅ fixed

        const user = await User.find({
            $and: [
                {
                    $or: [
                        { username: { $regex: '.*' + search + '.*', $options: 'i' } },
                        { fullname: { $regex: '.*' + search + '.*', $options: 'i' } }
                    ]
                },
                { _id: { $ne: currentUserID } }   // Logged user details not showing for this line
            ]
        })
            .select("-password")
            .select("-email");

        res.status(200).send(user);
    } catch (error) {
        console.error("Error in getUserBySearch:", error.message);
        res.status(500).send({ success: false, message: error.message });
    }
};



// Current chats Controller
export const getCurrentChatters = async (req, res) => {
    try {
        const currentUserID = req.user?._id; // middleware must attach user to req

        // Find conversations where the current user is a participant
        const currentChatters = await Conversation.find({
            participants: currentUserID,
        }).sort({ updatedAt: -1 });

        // If no conversations, return empty
        if (!currentChatters || currentChatters.length === 0) {
            return res.status(200).send([]);
        }

        // Collect all participants (except the current user)
        const participantsIDS = currentChatters.reduce((ids, conversation) => {
            const otherParticipants = conversation.participants.filter((id) => id.toString() !== currentUserID.toString());
            return [...ids, ...otherParticipants];
        }, []);

        // Filter duplicates
        const uniqueParticipants = [...new Set(participantsIDS.map((id) => id.toString()))];

        // Fetch user details of other participants (except password)
        const users = await User.find({ _id: { $in: uniqueParticipants } }).select("-password"). select("-email");

        res.status(200).send(users);
    } catch (error) {
        console.error("Error in getCurrentChatters:", error.message);
        res.status(500).send({ success: false, message: error.message });
    }
}
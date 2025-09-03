
import Conversation from "../Models/conversationModels.js";
import Message from "../Models/messageSchema.js";
import { getReciverSocketId, io } from "../Socket/socket.js";

// Send Message Controller
// export const sendMessage = async (req, res) => {
//     try {
//         const { message } = req.body;
//         const { id: reciverId } = req.params;    // receiver from URL
//         const senderId = req.user._id;           // sender from logged in user (middleware)

//         // find existing conversation between sender and receiver
//         let chats = await Conversation.findOne({
//             participants: { $all: [senderId, reciverId] }
//         });

//         // if no conversation exists, create a new one
//         if (!chats) {
//             chats = await Conversation.create({
//                 participants: [senderId, reciverId],
//             });
//         }

//         // create a new message
//         const newMessage = new Message({
//             senderId,
//             reciverId,
//             message,
//             conversationId: chats._id
//         });

//         // console.log("chats:----")
//         // push new message id into conversation
//         if (newMessage) {
//             chats.messages.push(newMessage._id);
//         }

//         // save both conversation and message
//         await Promise.all([chats.save(), newMessage.save()]);

//         // Socket io. code-------------------------
//         const reciverSocketId = getReciverSocketId(reciverId);
//         if (reciverSocketId) {
//             io.to(reciverSocketId).emit("newMessage", newMessages)
//         }

//         // return the new message
//         res.status(201).send(newMessage);

//     } catch (error) {
//         console.log("Error in sendMessage:", error.message);
//         res.status(500).send({
//             success: false,
//             message: error.message
//         });
//     }
// };

// Send Message Controller
export const sendMessage = async (req, res) => {
    try {
        const { message } = req.body;
        const { id: reciverId } = req.params;    // receiver from URL
        const senderId = req.user._id;           // sender from logged in user (middleware)

        // find existing conversation between sender and receiver
        let chats = await Conversation.findOne({
            participants: { $all: [senderId, reciverId] }
        });

        // if no conversation exists, create a new one
        if (!chats) {
            chats = await Conversation.create({
                participants: [senderId, reciverId],
            });
        }

        // create a new message
        const newMessage = new Message({
            senderId,
            reciverId,   // ⚠️ consider renaming to receiverId everywhere for clarity
            message,
            conversationId: chats._id
        });

        // push new message id into conversation
        if (newMessage) {
            chats.messages.push(newMessage._id);
        }

        // save both conversation and message
        await Promise.all([chats.save(), newMessage.save()]);

        // ✅ FIXED HERE
        const reciverSocketId = getReciverSocketId(reciverId);
        if (reciverSocketId) {
            io.to(reciverSocketId).emit("newMessage", newMessage);  // ✅ send single message
        }

        // return the new message
        res.status(201).send(newMessage);

    } catch (error) {
        console.log("Error in sendMessage:", error.message);
        res.status(500).send({
            success: false,
            message: error.message
        });
    }
};



// Get Message Controller
export const getMessages = async (req, res) => {
    try {
        const { id: receiverId } = req.params;
        const senderId = req.user._id;

        // Find the conversation between sender and receiver
        const chats = await Conversation.findOne({
            participants: { $all: [senderId, receiverId] }
        }).populate("messages"); // populates messages with actual data

        if (!chats) return res.status(200).send([]);

        const message = chats.messages;
        res.status(200).send(message);
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: error
        });
    }
};
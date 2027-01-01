import { Model } from "mongoose";
import { DBrepository } from "./db.repositories";
import ChatModel, { IChat } from "../models/chat.model";






 class ChatReository extends DBrepository<IChat> {

    constructor(public readonly model:Model<IChat> = ChatModel) {
        super(model)
    }

  
}

export default new ChatReository()
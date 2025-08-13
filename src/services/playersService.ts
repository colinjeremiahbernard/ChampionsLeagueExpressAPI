
import { HttpResponse } from "../models/HttpResponseModel";
import { PlayerModel } from "../models/playerModel";
import { statisticsModel } from "../models/statisticsModel";
import * as PlayerRepository from "../repositories/playersRepository";
import { ok, created, noContent, badRequest } from '../utils/httpHelper';


export const getPlayerService = async():Promise<HttpResponse> => {
    const data = await PlayerRepository. findAllPlayers();
    console.log("Fetched players:", data);
    let response: HttpResponse;

    if(data) {
       return await ok(data);
    }else {
        return await noContent();
    }
};

export const getPlayerByIdService = async (id: number): Promise<HttpResponse | null> => {
    const data = await PlayerRepository.findPlayerById(id);
    let response: HttpResponse;

    if(data) {
        response = await ok(data);
    }else {
        response = await noContent();
    }
    return response;
};

export const createPlayerService = async (player: PlayerModel):Promise<HttpResponse> => {
    

if(Object.keys(player).length > 0) {
        await PlayerRepository.insertPlayer(player);
        return await created();
    }else {
        return await badRequest();
    }
};

export const deletePlayerService = async (id: number) => {
    let response = null;
  const isDeleted =
    await PlayerRepository.deleteOnePlayer(id);

    if(isDeleted) {
    response = await ok({message: "deleted"});
    } else {
       response = await badRequest(); 
    }
    return response;
};

export const updatePlayerService = async (id: number, statistics: statisticsModel):Promise<HttpResponse | null> => {
   const data = await PlayerRepository.findAndModifyPlayer(id, statistics);
   if(Object.keys(data).length === 0) {
    return null;
   }
   return await ok(data);
};
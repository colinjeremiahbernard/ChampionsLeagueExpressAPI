import {ok} from "../utils/httpHelper";
import { HttpResponse } from "../models/HttpResponseModel";
import * as repository from "../repositories/clubsRepository"

export const getClubService = async(): Promise<HttpResponse> => {
   const data = await repository.findAllClubs();
    
    const response = ok(data);

    return response;
};
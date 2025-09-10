import {test as baseTest,expect as baseExpect} from "@playwright/test"
import tokenManager from "../utils/tokenManager"

type MyFixtures={
    token:string
};

export const test=baseTest.extend<MyFixtures>({
  token:async({},use)=>{
  const tokenManagerObj=new tokenManager();  
  const token= await tokenManagerObj.getToken();
  await use(token);
}})
export const expect = baseExpect;

import { test, expect } from '@playwright/test';
import {faker} from "@faker-js/faker";
import { DateTime } from 'luxon';
import axios, { AxiosResponse } from 'axios';
 export class bookingService{
    private baseUrl:string
    constructor(){
        this.baseUrl='https://restful-booker.herokuapp.com/booking'

    }

    async getAllBookingRes():Promise<AxiosResponse>{
      return await axios.get(`${this.baseUrl}`)
    }

     async getBookingIDwithParams(firstname:string,lastname:string):Promise<AxiosResponse>{
      return await axios.get(this.baseUrl,{params:{firstname:firstname,lastname:lastname}});
    }
 async createBooking(): Promise<AxiosResponse> {
    const bodyData = {
      firstname: faker.person.firstName(),
      lastname: faker.person.lastName(),
      totalprice: faker.number.int({ min: 100, max: 500 }), 
      depositpaid: faker.datatype.boolean(),
      bookingdates: {
        checkin: DateTime.now().toFormat('yyyy-MM-dd'),
        checkout: DateTime.now().plus({ days: 10 }).toFormat('yyyy-MM-dd'),
      },
      additionalneeds: 'Breakfast',
    };

    console.log("📦 Sending request body:", JSON.stringify(bodyData, null, 2));

    return axios.post(this.baseUrl, bodyData, {
      headers: {
         'Content-Type': 'application/json',
         Accept: "application/json", 
        }
    })
  }

 async updateBooking(bookingid: number,token: string): Promise<AxiosResponse> {
    const updatedData = {
      firstname: faker.person.firstName(),
      lastname: faker.person.lastName(),
      totalprice: faker.number.int({ min: 200, max: 1000 }),
      depositpaid: faker.datatype.boolean(),
      bookingdates: {
        checkin: DateTime.now().toFormat("yyyy-MM-dd"),
        checkout: DateTime.now().plus({ days: 5 }).toFormat("yyyy-MM-dd"),
      },
      additionalneeds: "Lunch",
    };
    console.log("📦 Sending request body:", JSON.stringify(updatedData, null, 2));

    return axios.put(`${this.baseUrl}/${bookingid}`, updatedData, {
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Cookie: `token=${token}`,
      },
    });
 }
}
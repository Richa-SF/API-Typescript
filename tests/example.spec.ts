import { test, expect } from '../fixtures/fixture';
import axios from 'axios';
import { bookingService } from '../Services/bookingService';
import tokenManager from '../utils/tokenManager';
test('has title', async () => {
  const bookingObj=new bookingService();
  const res1=await bookingObj.getAllBookingRes();
 const res2=await bookingObj.getBookingIDwithParams('sally','brown');
expect(res2.status).toBe(200);
console.log(res2.data);
const res3=await bookingObj.createBooking();
expect(res3.status).toBe(200);
});

test('Update booking', async ({ token }) => {
  const bookingObj=new bookingService();
const res1=await bookingObj.createBooking();
const bookingid=res1.data.bookingid;
const res2=await bookingObj.updateBooking(bookingid,token)
expect(res2.status).toBe(200);
});

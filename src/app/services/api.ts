import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Api {
  baseUrl = 'https://railway.stepprojects.ge/api/';

  constructor(private http: HttpClient) {}

  // Stations
  getStations() {
    return this.http.get<any[]>(this.baseUrl + 'stations');
  }

  // Trains
  getTrains() {
    return this.http.get<any[]>(this.baseUrl + 'trains');
  }
  getTrainById(id: number) {
    return this.http.get<any>(this.baseUrl + `trains/${id}`);
  }

  // Vagons
  getVagons() {
    return this.http.get<any[]>(this.baseUrl + 'vagons');
  }
  getVagonById(id: number) {
    return this.http.get<any>(this.baseUrl + `getvagon/${id}`);
  }

  // Departures
  getDepartures() {
    return this.http.get<any[]>(this.baseUrl + 'departures');
  }
  getDeparture() {
    return this.http.get<any>(this.baseUrl + 'getdeparture');
  }

  // Tickets
  getTickets() {
    return this.http.get<any[]>(this.baseUrl + 'tickets');
  }
  registerTicket(body: any) {
    return this.http.post(this.baseUrl + 'tickets/register', body);
  }
  checkTicketStatus(ticketId: number) {
    return this.http.get<any>(this.baseUrl + `tickets/checkstatus/${ticketId}`);
  }
  confirmTicket(ticketId: number) {
    return this.http.get<any>(this.baseUrl + `tickets/confirm/${ticketId}`);
  }
  cancelTicket(ticketId: number) {
    return this.http.delete(this.baseUrl + `tickets/cancel/${ticketId}`);
  }
  cancelAllTickets() {
    return this.http.delete(this.baseUrl + 'tickets/cancelAll');
  }

  // Seat
  getSeat(seatId: number) {
    return this.http.get<any>(this.baseUrl + `seat/${seatId}`);
  }
}
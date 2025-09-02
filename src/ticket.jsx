import './ticket.css'
import TicketNum from "./ticketNum"
export default function ticket({ticket}){
    return (
        <div className="ticket">
            <p>Ticket</p>
            {ticket.map((num, idx)=>(
                <TicketNum num={num} key={idx}/>
            ))}
        </div>
    )
}
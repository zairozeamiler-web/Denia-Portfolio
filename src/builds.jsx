import { useState } from "react";
import { builds } from "./data.js";

export default function Builds() {
    const [category, setCategory] = useState("All");
    const [query, setQuery] = useState("");

    const shown = builds.filter((b) =>
    (category === "All" || b.type === category) &&
    b.name.toLowerCase().includes(query.trim().toLowerCase())
    );

    return (
        <section id="builds" className="builds">
            <p className="section-number">03 / BUILDS</p>
            <h2>Denia's Builds</h2>
            <p>Explore sample build ideas and pick one that matches your playstyle. Fan-Made examples, not official data.</p>

            <div className="filters">
                {["All", "Damage", "Support"].map((c) => (
                    <button key={c} className={"btn small" + (c === category ? " active" : "")} onClick={() => setCategory(c)}>{c}</button>
                ))}

                <input type="search" placeholder="Search builds..." aria-label="Search builds" value={query} onChange={(e) => setQuery(e.target.value)} />
            </div>

            <div className="table-wrap">
                <table>
                <thead>
                    <tr>
                        <th>Build</th>
                        <th>Role</th>
                        <th>Priority stats</th>
                        <th>Notes</th>
                    </tr>
                </thead>

            
            <tbody>
                {shown.length === 0 ? (
                    <tr><td colSpan="4">No builds match your search.</td></tr>
                ) : shown.map((b) => (
                    <tr key={b.name}>
                        <td>{b.name}</td>
                        <td>{b.type}</td>
                        <td>{b.stats}</td>
                        <td>{b.notes}</td>
                    </tr>
                ))}
            </tbody>
        </table>
     </div>


    <ul>
        <li>Team roles
            <ul>
                <li>Damage Dealer</li>
                <li>Support</li>
            </ul>
        </li>

        <li>Learn more: <a href="https://wutheringwaves.kurogames.com/" target="_blank"
        rel="noopener noreferrer" style={{color: "#E8D1DC"}}>Wuthering Waves Official Site</a></li>
    </ul>
</section>
            );
        }


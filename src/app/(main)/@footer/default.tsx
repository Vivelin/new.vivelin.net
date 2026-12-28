import RandomQuote from './RandomQuote';
import './footer.css';

export default function Footer() {
    return (
        <footer>
            <RandomQuote />
            <p className="disclaimer">
                Made by a human being without AI assistance or AI-enabled tools.
            </p>
        </footer>
    );
}

import { FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Info() {
	return (
		<header>
			<img className="profile-img" src="src/assets/profile_picture.jpg" />
			<div className="info">
				<h1 id="name">Greta Rakauskaite</h1>
				<h2 id="job-title">Frontend Developer</h2>
				<a
					href="https://gretara.github.io/portfolio2023/"
					target="_blank"
					id="website-link"
				>
					portfolio.website
				</a>
				<div className="link-buttons">
					<button id="email-btn" type="button">
						<a href="mailto:greta.rakauskaite0@gmail.com">
							<MdEmail />
							Email
						</a>
					</button>
					<button id="linkedin-btn" type="button">
						<a
							href="https://www.linkedin.com/in/greta-rakauskaite/"
							target="_blank"
						>
							<FaLinkedin />
							LinkedIn
						</a>
					</button>
				</div>
			</div>
		</header>
	);
}

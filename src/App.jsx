import './App.css'

function App() {
	return (
		<div className="app">
			{/* Header Section */}
			<header className="header">
				<div className="header-content">
					<div className="header-main">
						<div className="logo-section">
							<img src="/image.png" alt="JSS Academy Logo" className="jss-logo" />
						</div>
						<div className="title-section">
							<div className="institution-name">JSS Mahavidyapeetha</div>
							<div className="institution-location">JSS Academy of Technical Education, Bengaluru</div>
						</div>
					</div>
					<div className="accreditations-bar">
						<div className="accreditation-item">Approved by All India Council for Technical Education (AICTE), New Delhi.<br />
							Six UG programs are Accredited by National Board of Accreditation (NBA), New Delhi.<br />
							Recognized under 2(f) University Grants Commission (UGC), New Delhi<br />
							Affiliated to Visvesvaraya Technological University (VTU) Belagavi, Karnataka. Recognized by Govt. of Karnataka.</div>
					</div>
				</div>
			</header>

			{/* Main Content */}
			<main className="main-content">
				<div className="container">
					{/* AICTE IDEA Lab Information */}
					<section className="info-section">
						<h2>AICTE IDEA Lab</h2>

						<div className="info-content">
							<p>
								JSS Academy of Technical Education (JSSATE), Bengaluru, is proud to be one of the approved institutes under the prestigious AICTE IDEA (Idea Development, Evaluation and Application) Lab initiative by the All India Council for Technical Education (AICTE), New Delhi. This Lab scheme is aimed at transforming engineering education through hands-on STEM learning and innovation. The Labs provide institutional space, infrastructure and resources where students and faculty can bring their ideas to life through prototyping and experimentation.
							</p>

							<p>
								The JSSATE–AICTE IDEA Lab is envisioned as an innovation hub embedded within the institution, where the entire campus community including students from engineering, management, and allied areas can ideate, prototype, and launch products or solutions.
							</p>

							<p>
								The Lab bridges the gap between conceptual learning and practical application by nurturing entrepreneurial mindsets, facilitating patents, startups, and publications, while also strengthening the research ecosystem.
							</p>

							<h3>Objectives & Educational Vision</h3>
							<ul>
								<li>Foster creativity, critical thinking, problem-solving, design thinking, and collaboration among students.</li>
								<li>Enable hands-on, interdisciplinary project development that aligns with NEP 2020 goals and industry-relevant innovation.</li>
							</ul>

							<h3>Activities, Training & Impact</h3>
							<ul>
								<li>Faculty Development Programs (FDPs) to equip faculty with mentoring and innovation skills.</li>
								<li>Student Workshops, Bootcamps, Innovation challenges, skilling programs, annual conferences, open days, and internships.</li>
							</ul>

							<p>
								This webpage serves as the official reference link for quotation and procurement purposes related to the AICTE IDEA Lab initiative at JSS Academy of Technical Education.
							</p>
						</div>
					</section>

					{/* PDF Download Section */}
					<section className="pdf-section">
						<div className="pdf-container">
							<a href="/aicte_scheme_document.pdf" target="_blank" rel="noopener noreferrer" className="pdf-link">
								<div className="pdf-box">
									<div className="pdf-icon">📄</div>
									<div className="pdf-text">AICTE Scheme Document</div>
								</div>
							</a>
							{/* <a href="/dummy pdf.pdf" target="_blank" rel="noopener noreferrer" className="pdf-link"> */}
							<a href="#" rel="noopener noreferrer" className="pdf-link" target="_self">
								<div className="pdf-box">
									<div className="pdf-icon">📄</div>
									<div className="pdf-text">Call for Quotations - Tender Document for AICTE IDEA Lab Equipment Document (2025)</div>
								</div>
							</a>
						</div>
					</section>

					{/* Contact Details Section */}
					<section className="contact-section">
						<h2>Contact Details</h2>
						<div className="contact-info">
							<div className="contact-item">
								<strong>Name:</strong> Dr. Mallikarjunaswamy S
							</div>
							<div className="contact-item">
								<strong>Role:</strong> AICTE IDEA Lab Faculty Coordinator
							</div>
							<div className="contact-item">
								<strong>Email:</strong> mallikarjunaswamys@jssateb.ac.in
							</div>
							<div className="contact-item">
								<strong>Mobile:</strong> +91-9036337480
							</div>
						</div>
						<div className="contact-info">
							<div className="contact-item">
								<strong>Name:</strong> Dr. Prabhudev Jagadeesh
							</div>
							<div className="contact-item">
								<strong>Role:</strong> AICTE IDEA Lab Faculty Co-ordinator
							</div>
							<div className="contact-item">
								<strong>Email:</strong> prabhudevjagadeeshp@jssateb.ac.in
							</div>
							<div className="contact-item">
								<strong>Mobile:</strong> +91-9886893897
							</div>
						</div>
					</section>
				</div>
			</main>
		</div>
	)
}

export default App

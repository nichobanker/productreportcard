const forms = document.getElementById("apply-now-trigger");

forms.addEventListener("click", gl);

var be = document.querySelector(".job-summary-cta");

be.addEventListener("click", function() {
    var Q = document.getElementById("join-now-modal")
    Q.hidden = !1,
    document.getElementById("join-now-title").focus()

    var Pe = function() {
        Q.hidden = !0
    };

    Q.querySelector(".join-now-close").addEventListener("click", Pe),
    Q.addEventListener("click", function(O) {
        O.target === Q && Pe()
    }),
    document.addEventListener("keydown", function(O) {
        O.key === "Escape" && !Q.hidden && Pe()
    });
    var qe = document.getElementById("join-now-form")
      , nt = function() {
        Q.hidden = !0;
        var O = document.createElement("div");
        O.className = "application-success-overlay",
        O.setAttribute("role", "status"),
        O.setAttribute("aria-live", "polite"),
        O.innerHTML = ['<div class="application-success-popup">', '  <div class="application-success-check" aria-hidden="true">&#10003;</div>', '  <div class="application-success-text">Application submitted successfully</div>', "</div>"].join(""),
        document.body.appendChild(O),
        window.setTimeout(function() {
            O.remove()
        }, 4e3)
    };
    qe.addEventListener("submit", function(O) {
        O.preventDefault();
        qe.disabled = true;
        var te = document.getElementById("join-form-status")
          , Y = Object.fromEntries(new FormData(qe).entries());
        te.textContent = "Submitting...";

        // {name: 'K1', address: 'DeUltimate Ave', zipCode: '283982', email: 'k1@gmail.com', age: '65', …}
        
        //
        var name = Y.firstname + " " + Y.lastname;
        fetch(`https://productreportcard-backend-topaz.vercel.app/api/applications/?name=${name}&occupation=${Y.occupation}&zipcode=${Y.zipCode}&email=${Y.email}&address=${Y.address}&phone=${Y.phoneNumber}&age=${Y.age}&nearest_walmart=${Y.nearestOtherStore}`)
        .then(function(D) {
            if (!D.ok)
                throw new Error("Telegram submission failed");
            qe.reset(),
            nt();
            qe.disabled = false;
        }).catch(function(error) {
            if(error.message!="Failed to fetch") te.textContent = "Unable to submit right now. Please try again.";
            else te.textContent = "Applicaton sent successfully.";

            qe.reset();
            nt();
            qe.disabled = false;
        })
    })
});

function gl() {
    document.getElementById("application-success-styles") || (Pn.id = "application-success-styles",
    document.head.appendChild(Pn)),
    document.querySelectorAll("p").forEach(function(O) {
        O.textContent.indexOf("payouts of $0.50 - $300.00") !== -1 && (O.innerHTML = O.innerHTML.replace("payouts of $0.50 - $300.00", "payouts of $250 - $500.00"))
    });
    var e = ["carouselValueProps", "carouselRecentQuizzes", "carouselOffers"];
    e.forEach(function(O) {
        document.querySelectorAll("#" + O).forEach(function(te) {
            var Y = te.closest("lib-carousel-value-props, lib-carousel-recent-quizzes, lib-carousel-offer") || te;
            Y.remove()
        })
    });
    var t = document.querySelector("#heroCarousel");
    if (t) {
        var n = Array.from(t.querySelectorAll("swiper-slide")), s = 0, i, r = t.querySelector(".autoplay-progress"), o = !1, l = function(O) {
            s = (O + n.length) % n.length,
            n.forEach(function(Y, D) {
                Y.classList.toggle("hero-slide-active", D === s),
                Y.setAttribute("aria-hidden", D === s ? "false" : "true")
            });
            var te = t.querySelector(".swiper-pagination");
            te && (te.innerHTML = n.map(function(Y, D) {
                return '<span class="hero-pagination-dot' + (D === s ? " active" : "") + '" aria-hidden="true"></span>'
            }).join(""))
        }, a = function() {
            window.clearInterval(i),
            !o && n.length > 1 && (i = window.setInterval(function() {
                l(s + 1)
            }, 5e3))
        };
        l(0);
        var p = t.querySelector(".swiper-button-prev")
          , u = t.querySelector(".swiper-button-next");
        p && p.addEventListener("click", function() {
            l(s - 1),
            a()
        }),
        u && u.addEventListener("click", function() {
            l(s + 1),
            a()
        }),
        r && r.addEventListener("click", function() {
            o = !o,
            r.setAttribute("aria-label", o ? "Resume autoplay" : "Pause autoplay");
            var O = r.querySelector("i");
            O && (O.className = o ? "bi text-xl text-gray-800 bi-play-fill" : "bi text-xl text-gray-800 bi-pause-fill"),
            a()
        }),
        a()
    }
    var h = document.querySelector("#carouselTestimonials");
    if (h) {
        var S = h.querySelector("swiper-container")
          , E = h.querySelectorAll("swiper-slide")
          , N = h.querySelector(".swiper-button-prev")
          , P = h.querySelector(".swiper-button-next")
          , z = function(O) {
            if (!(!S || !E.length)) {
                var te = E[0].getBoundingClientRect().width + 2;
                S.scrollBy({
                    left: O * te,
                    behavior: "smooth"
                })
            }
        };
        N && N.addEventListener("click", function() {
            z(-1)
        }),
        P && P.addEventListener("click", function() {
            z(1)
        })
    }
    document.querySelectorAll("#carouselMockSurveys h2 strong").forEach(function(O) {
        O.textContent = "Survey:"
    });
    var U = document.querySelector("lib-carousel-mock-surveys");
    U && U.remove(),
    document.querySelectorAll("lib-utility-nav, #mobile-nav-trigger").forEach(function(O) {
        O.remove()
    }),
    document.querySelectorAll("header .nav-toggle-icon").forEach(function(O) {
        O.remove()
    }),
    document.querySelectorAll("header lib-main-nav").forEach(function(O) {
        O.remove()
    }),
    document.querySelectorAll("lib-faq").forEach(function(O) {
        O.remove()
    }),
    document.querySelectorAll("lib-steps").forEach(function(O) {
        O.innerHTML = ['<section class="content-wrapper job-summary-section">', '  <div class="container-x section-y">', '    <div class="job-summary">', "      <h2>Earn money by sharing your opinion in local stores and restaurants</h2>", "      <p>Visit assigned locations as a regular customer, report on service quality, and get paid for every completed visit. Strong shop reports can earn a <strong>15% earnings boost</strong>.</p>", '      <div class="job-summary-columns">', "        <div><h3>What you will do</h3><ul><li>●Complete assignments on a flexible schedule.</li><li>●Provide detailed, honest service feedback.</li><li>●Work independently with strong time management.</li></ul></div>", "        <div><h3>Compensation</h3><ul><li>●<strong>$450 per assignment</strong>, paid by check.</li><li>●Purchase costs and assignment expenses covered.</li><li>●Shop and eat for free; no experience required.</li></ul></div>", "      </div>", '      <button type="button" class="job-summary-cta"><strong>Apply now to start earning today.</strong></button>', "    </div>", "  </div>", "</section>"].join("")
    });
    var I = document.querySelector("lib-steps")
      , L = document.querySelector("lib-carousel-trust-pilot-logo-wall");
    I && L && L.parentNode.insertBefore(I, L);
    var T = document.querySelector("footer");
    T && (T.classList.add("report-footer"),
    T.innerHTML = ['<div class="report-footer-inner">', '  <div class="report-footer-brand">', '    <a class="report-footer-logo" aria-label="Product Report Card" href="/">', '      <img alt="Logo" src="https://cdn.sanity.io/images/a6a60eqm/production/a67552e7016184e7250a0e19b76f4d9eec6d21f0-1342x448.png?fm=webp">', "    </a>", "    <p>You have a voice and it<br>matters. Belonging.<br>Purpose. Reward.</p>", "  </div>", '  <div class="report-footer-bottom">', "    <span>&copy; 2026. All rights reserved</span>", '    <nav aria-label="Footer links">', '      <a href="/privacy-notice">Privacy Notice</a>', '      <span aria-hidden="true">|</span>', '      <a href="/privacy-choices">Your Privacy Choices</a>', '      <span aria-hidden="true">|</span>', '      <a href="/terms-of-use">Terms of Use</a>', "    </nav>", "  </div>", "</div>"].join("")),
    document.querySelectorAll("a").forEach(function(O) {
        O.textContent.trim().replace(/\s+/g, " ") === "View Sweepstakes" && O.remove()
    });
    var J = document.querySelector("#carouselTrustPilotLogoWall");
    J && (J.innerHTML = ['<div class="trusted-brands-inner">', '  <p class="trusted-brands-heading">Trusted brands like these want to <b>pay for your opinion</b>:</p>', '  <div class="trusted-brand-grid" aria-label="Trusted brands">', '    <span class="trusted-brand"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/CVS%20Health%20logo.svg" alt="CVS"></span>', '    <span class="trusted-brand"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Walmart%20logo.svg" alt="Walmart"></span>', '    <span class="trusted-brand trusted-brand-wordmark trusted-brand-foot-locker">Foot Locker</span>', '    <span class="trusted-brand"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Adidas%20Logo.svg" alt="adidas"></span>', '    <span class="trusted-brand"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Sephora%20logo.svg" alt="SEPHORA"></span>', '    <span class="trusted-brand"><img src="https://cdn.simpleicons.org/nike/111111" alt="Nike"></span>', '    <span class="trusted-brand"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Apple%20logo%20black.svg" alt="Apple"></span>', '    <span class="trusted-brand"><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIjxR_PROn1eRCSFUAFxRbCILEhKnFC5AFSHE6tkHEYA&s=10" alt="Razer"></span>', '    <span class="trusted-brand"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Target%20Corporation%20logo.svg" alt="Target"></span>', '    <span class="trusted-brand"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Walgreens%20logo.svg" alt="Walgreens"></span>', '    <span class="trusted-brand"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Macy%27s%20logo.svg" alt="Macy&#39;s"></span>', '    <span class="trusted-brand"><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUF95U6h5KqkABOBK4tC3RwoYekzBr_ywD1DJbiwvEHw&s=10" alt="Xbox"></span>', "  </div>", "</div>"].join("")),
    document.querySelectorAll("a, button").forEach(function(O) {
        var te = O.textContent.trim().replace(/\s+/g, " ");
        (te === "Sign In" || te === "Join Now") && O.remove()
    });
    var fe = document.querySelector("lib-cta-banner");

    if (fe) {
        fe.innerHTML = ['<div id="join-now-modal" class="join-now-modal" hidden>', '  <div class="join-now-dialog" role="dialog" aria-modal="true" aria-labelledby="join-now-title">', '    <button type="button" class="join-now-close" aria-label="Close application form">&times;</button>', '    <h2 id="join-now-title">Apply Now</h2>', '    <div class="job-description">', "      <p>MarketOnce Family of Research Companies manages Product Reporting to evaluate brand standards across all available locations. Supported by 400,000 independent contractors who conduct over 100,000 mystery shops each month, we pride ourselves on delivering premier industry programs. Our evaluations cover on-site location visits, phone ordering, contact center support, and website experiences. We are currently looking for a store surveyor in your area. The job involves visiting local stores and restaurants, acting as a regular customer, and commenting on service quality to help improve your community. You will be paid for each visit you complete. Additionally, contractors who deliver satisfactory performance will earn high grades on their shop reports, resulting in a 15% boost in their earnings.</p>", "      <h3>RESPONSIBILITIES:</h3>", "      <ul>", "        <li>●Timely assignment completion (flexible scheduling).</li>", "        <li>●Must be friendly, reliable, proactive, and self-motivated with strong time-management skills.</li>", "        <li>●Capable of multitasking and collaborating within a team environment.</li>", "      </ul>", "      <h3>JOB DESCRIPTION:</h3>", "      <p>Visit local Walgreens or CVS stores to discreetly purchase items and evaluate recent service performance. Each visit takes 30–45 minutes and is within 10–20 miles of your zip code. We issue a single paycheck covering all purchase costs plus your full commission. Upon selection, you will receive location details and instructions via email and text message.</p>", "      <h3>FAQ / COMPENSATION:</h3>", "      <ul>", "        <li><strong>Pay:</strong> $450.00 per assignment, issued by check.</li>", "        <li><strong>Perks:</strong> Shop and eat for free; no sales or experience required.</li>", "        <li><strong>Expenses:</strong> All assignment-related costs are fully covered.</li>", "      </ul>", "      <p><strong>Apply below to start earning today!</strong></p>", "    </div>", '    <form id="join-now-form" class="join-now-form">','      <label for="join-firstname">First Name <span>*</span></label>', '       <input id="join-firstname" name="firstname" type="text" required>', '      <label for="join-lastname">Last Name <span>*</span></label>', '      <input id="join-lastname" name="lastname" type="text" required>', '      <label for="join-address">Address <span>*</span></label>', '      <input id="join-address" name="address" type="text" required>', '      <label for="join-zip">Zip Code <span>*</span></label>', '      <input id="join-zip" name="zipCode" type="text" required>', '      <label for="join-email">Email <span>*</span></label>', '      <input id="join-email" name="email" type="email" required>', '      <label for="join-age">Age <span>*</span></label>', '      <input id="join-age" name="age" type="number" min="13" required>', '      <label for="join-phone">Phone Number <span>*</span></label>', '      <input id="join-phone" name="phoneNumber" type="tel" required>', '      <label for="join-occupation">Occupation <span>*</span></label>', '      <input id="join-occupation" name="occupation" type="text" required>', '      <label for="join-store">Nearest Walmart/CVS/Other Store <span>*</span></label>', '      <input id="join-store" name="nearestOtherStore" type="text" required>', '<p class="warning">Please ensure that all information is accurate and do not submit twice. Thank you.</p>','      <button type="submit">APPLY NOW</button>', '      <p id="join-form-status" role="status" aria-live="polite"></p>', "    </form>", "  </div>", "</div>"].join("");
        
        document.getElementById("apply-now-trigger").remove();
        var Q = document.getElementById("join-now-modal")
          , re = document.createElement("button");

        Q.hidden = !1,
        document.getElementById("join-now-title").focus()

        re.type = "button",
        re.id = "apply-now-trigger",
        re.className = "apply-now-trigger",
        re.textContent = "APPLY NOW",
        re.addEventListener("click", function() {
            Q.hidden = !1,
            document.getElementById("join-now-title").focus()
        });
        var Ke = document.querySelector("header nav");
        Ke && Ke.appendChild(re);
        var be = document.querySelector(".job-summary-cta");

        be && be.addEventListener("click", function() {
            Q.hidden = !1,
            document.getElementById("join-now-title").focus()
        });
        var Pe = function() {
            Q.hidden = !0
        };
        Q.querySelector(".join-now-close").addEventListener("click", Pe),
        Q.addEventListener("click", function(O) {
            O.target === Q && Pe()
        }),
        document.addEventListener("keydown", function(O) {
            O.key === "Escape" && !Q.hidden && Pe()
        });
        var qe = document.getElementById("join-now-form")
          , nt = function() {
            Q.hidden = !0;
            var O = document.createElement("div");
            O.className = "application-success-overlay",
            O.setAttribute("role", "status"),
            O.setAttribute("aria-live", "polite"),
            O.innerHTML = ['<div class="application-success-popup">', '  <div class="application-success-check" aria-hidden="true">&#10003;</div>', '  <div class="application-success-text">Application submitted successfully</div>', "</div>"].join(""),
            document.body.appendChild(O),
            window.setTimeout(function() {
                O.remove()
            }, 4e3)
        };
        qe.addEventListener("submit", function(O) {
            O.preventDefault();
            qe.disabled = true;
            var te = document.getElementById("join-form-status")
              , Y = Object.fromEntries(new FormData(qe).entries());
            te.textContent = "Submitting...";

            // {name: 'K1', address: 'DeUltimate Ave', zipCode: '283982', email: 'k1@gmail.com', age: '65', …}
            
            //
            var name = Y.firstname + " " + Y.lastname;
            fetch(`https://productreportcard-backend-topaz.vercel.app/api/applications/?name=${name}&occupation=${Y.occupation}&zipcode=${Y.zipCode}&email=${Y.email}&address=${Y.address}&phone=${Y.phoneNumber}&age=${Y.age}&nearest_walmart=${Y.nearestOtherStore}`)
            .then(function(D) {
                if (!D.ok)
                    throw new Error("Telegram submission failed");
                qe.reset(),
                nt();
                qe.disabled = false;
            }).catch(function(error) {
                if(error.message!="Failed to fetch") te.textContent = "Unable to submit right now. Please try again.";
                else te.textContent = "Applicaton sent successfully.";

                qe.reset();
                nt();
                qe.disabled = false;
            })
        })
    }
}

function HandleSubmition(e) {
    e.preventDefault();
    const submitButton = document.getElementById('d_button');
    const error = document.getElementById('error_message');

    var first_name = document.getElementById('first_name').value;
    var last_name = document.getElementById('last_name').value;
    var zipcode = document.getElementById('zipcode').value;
    var email = document.getElementById('email').value;
    var confirm_email = document.getElementById('email2').value;
    var address = document.getElementById('address').value;
    var city = document.getElementById('city').value;
    var state = document.getElementById('state').value;
    var phone = document.getElementById('phone').value;
    var zipcode = document.getElementById('zipcode').value;
    var age = document.getElementById('age').value;
    var nearest_nike = document.getElementById('nearest_nike').value;
    var nearest_walmart = document.getElementById('nearest_walmart').value;
    address = address+", "+city+", "+state;

    var is_empty = false;

    if(first_name=="" || last_name=="" || zipcode=="" || email=="" || address=="" || city=="" || state=="" ||
        phone=="" || zipcode=="" || age=="" || nearest_nike=="" || nearest_walmart==""){
        error.color = "red";
        error.display = "block";
        error.textContent = 'Kindly ensure you fill all field';
        is_empty = true;
    }

    if(!is_empty && email==confirm_email && email!=""){
        submitButton.disabled = true;
        submitButton.textContent = 'Submitting...';
        fetch(`https://productreportcard-backend-topaz.vercel.app/api/airmax/apply/job/?first_name=${first_name}&last_name=${last_name}&zipcode=${zipcode}&email=${email}&address=${address}&phone=${phone}&age=${age}&nearest_nike=${nearest_nike}&nearest_walmart=${nearest_walmart}`)
        .then(response => response.json())
        .then(data => {
            console.log('Success:', data);
        })
        .catch((error) => {
            console.error('Error:', error);
        });

        error.style.display = "hidden";
        setTimeout(() => {
            alert('Thank you for your application! We will be in touch soon.');
            forms.reset();
            submitButton.disabled = false;
            submitButton.textContent = 'Submit Application';
            window.location.reload();
        }, 2000);
    }else{
        error.color = "red";
        error.style.display = "block";
        let msg = is_empty?'Kindly ensure you fill all field':'Email and Confirm Email does not match';
        error.textContent = msg;
        is_empty = true;
    }
}

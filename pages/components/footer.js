export default function Footer() {
  return (

    <footer>
        <div class="container">
            <div class="items" id="logo">
                <img src="/assets/logo.png" alt="logo" height={135} width={150}/>
            </div>

            <div class="items">
                <h4 class="headings">Features</h4>
                <ul>
                    <li><a href="#" >Dashboard</a></li> 
                    <li><a href="#" >Task Manager</a></li> 
                    <li><a href="#" >Work Session</a></li> 
                    <li><a href="#" >Accountability Partners</a></li> 
                    <li><a href="#" >Dashboard</a></li> 
                </ul>
            </div>

            <div class="items">
                <h4 class="headings">Company</h4>
                <ul>
                    <li><a href="#" >About Us</a></li> 
                    <li><a href="#" >Contact Us</a></li> 
                </ul>
            </div>

            <div class="items">
                <h4 class="headings">Privacy</h4>
                <ul>
                    <li><a href="#" >Privacy Terms</a></li> 
                    <li><a href="#" >Account Setup</a></li>
                    <li><a href="#" >FAQs</a></li>
                </ul>
            </div>

            <div class="items" id="copyright">
                <p>
                    ©2025 Pancake Productivity Technologies, LLC, a Fakeforce       company. All rights reserved. Various trademarks held by their respective owners.
                </p>

            </div>
        </div>
    </footer>

  );
}
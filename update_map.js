const fs = require('fs');
let html = fs.readFileSync('public/index.html', 'utf8');

const posttestNode = `
                <!-- Post-Test Node -->
                <div id="node-posttest" class="map-node node-locked" style="top: 50%; left: 75%;">
                    <div class="node-icon">🔒</div>
                    <div class="node-label" style="background: rgba(0,0,0,0.5); padding: 2px 5px; border-radius: 5px; margin-top: 5px; white-space: nowrap;">Post-Test</div>
                </div>
                
                <!-- Reflection Node -->
                <div id="node-reflection" class="map-node node-locked" style="top: 30%; left: 85%;">
                    <div class="node-icon">🔒</div>
                    <div class="node-label" style="background: rgba(0,0,0,0.5); padding: 2px 5px; border-radius: 5px; margin-top: 5px; white-space: nowrap;">Refleksi</div>
                </div>
`;

// Insert the new nodes before the closing map-container div
html = html.replace('            </div>\n        </section>\n\n        <!-- 6. Level 1 Intro -->', posttestNode + '            </div>\n        </section>\n\n        <!-- 6. Level 1 Intro -->');

// Also add lines in SVG map-path
const posttestLine = `
                        <line x1="80%" y1="80%" x2="75%" y2="50%" stroke="#fff" stroke-width="6" stroke-dasharray="12, 12" opacity="0.5"/>
                        <line x1="75%" y1="50%" x2="85%" y2="30%" stroke="#fff" stroke-width="6" stroke-dasharray="12, 12" opacity="0.5"/>
`;
html = html.replace('                    </svg>', posttestLine + '                    </svg>');

fs.writeFileSync('public/index.html', html);

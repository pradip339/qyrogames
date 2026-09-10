const gamesList = [
    {
        name: "Bubble Shooter",
        slug: "bubble-shooter",
        imgUrl: "games/bubble-shooter/bubble_shooter_small.webp",
        description: "Pop your way to victory! Aim carefully and match 3 or more colorful bubbles to clear the board. Use strategy and skill to drop massive clusters for bonus points. A classic puzzle challenge that's easy to play but hard to master!",
        filepathCode: "games/bubble-shooter/index.html",
        category: ["Arcade", "Logic"],
        tags: [
            "Bubble Shooter", "Match 3 Game", "Classic Game", "Retro Game", 
            "Arcade Game", "Casual Game", "Fun Gameplay", "Puzzle Game", 
            "Mobile Game", "Addictive Game", "Endless Game", "Color Match", "Ball Shooter"
        ],
        howToPlay: [
            {
                title: "How to Play Bubble Shooter ? ⚔️",
                content: "The goal of Bubble Shooter is to clear all the bubbles from the playing field by forming groups of 3 or more bubbles of the same color.<br><br>• <strong>Aim & Shoot:</strong> Use your mouse or finger to aim your pointer at the clusters of bubbles you want to hit.<br>• <strong>Form Matches:</strong> Connect at least 3 bubbles of identical colors to pop them instantly.<br>• <strong>Clear the Ceiling:</strong> Prevent the descending wall of bubbles from reaching the bottom safety line. If the bubbles cross the bottom boundary, the game is over!<br>• <strong>Chain Reactions:</strong> Any bubbles that lose their connection to the top ceiling will automatically pop and fall, scoring massive avalanche points."
            },
            {
                title: "Strategy and Survival Tips 💡",
                content: "• <strong>Bank Shots Off Walls:</strong> Master the art of angling your shots against the left and right walls. Bouncing bubbles off the side rails allows you to slip into tight crevices and hit unreachable bubbles at the very top.<br>• <strong>Cut the Roots:</strong> Rather than popping low-hanging fruit, focus your firepower on the 'root' bubbles connecting a large cluster to the ceiling. Snipping the root drops every bubble beneath it in one single shot!<br>• <strong>Use the Swap Feature:</strong> Always keep an eye on your incoming bubble preview. If your current bubble doesn't match nearby targets, swap it to keep your momentum going.<br>• <strong>Prepare for Descending Rows:</strong> Every few shots that do not result in a pop will cause a new row of bubbles to push downwards. Maintain high accuracy to keep the ceiling elevated."
            },
            {
                title: "Scoring, Combos & High-Score Secrets 🏆",
                content: "• <strong>Cluster Drops:</strong> The larger the cluster of disconnected bubbles you drop with a single shot, the higher your avalanche multiplier score.<br>• <strong>Streak Bonuses:</strong> Clear consecutive clusters without a single miss to activate glowing streak multipliers.<br>• <strong>Color Elimination:</strong> Once every bubble of a specific color is cleared from the entire field, that color is completely eliminated for the remainder of the round, making future combos much easier to pull off!<br>• <strong>Endless Replayability:</strong> Sharpen your angles and aim to beat your high score with every round."
            }
        ]
    },
    {
        name: "Candy Crush",
        slug: "candy-crush",
        imgUrl: "games/candy-crush/candy_crush_small.webp",
        description: "Satisfy your sweet tooth with this delicious puzzle adventure! Swap and match tasty candies to create explosive combos and clear challenging levels. Each stage brings new treats and goals to keep you hooked. Can you conquer the candy kingdom?",
        filepathCode: "games/candy-crush/index.html",
        category: ["Logic", "Arcade"],
        tags: [
            "Candy Crush", "Match 3 Game", "Sweet Treats", "Candy Puzzle", 
            "Color Matching", "Casual Game", "Brain Game", "Arcade Puzzle", 
            "Combo Cascade", "Mobile Friendly", "Sugar Crush", "Jelly Blast", "Tile Match"
        ],
        howToPlay: [
            {
                title: "How to Play Candy Crush? 🍬",
                content: "Match 3 or more delicious candies of the same color by swapping adjacent treats horizontally or vertically.<br><br>• <strong>Swap & Match:</strong> Click and drag or swipe two neighboring candies to swap their positions.<br>• <strong>Form Lines of 3:</strong> Aligning 3 matching candies crushes them, clearing space for fresh candy to cascade down from above.<br>• <strong>Complete Stage Goals:</strong> Meet the required target score or clear specific obstacle tiles before running out of moves.<br>• <strong>Plan Your Cascades:</strong> Matching candies at the bottom creates chain reactions, dropping new candies and triggering automatic bonus matches."
            },
            {
                title: "Special Candies & Explosive Combos ⚡",
                content: "• <strong>Striped Candy:</strong> Match 4 candies in a row to create a Striped Candy. When cleared, it wipes out an entire row or column of candies across the board.<br>• <strong>Wrapped Candy:</strong> Match 5 candies in an L or T shape to create a Wrapped Candy, which detonates like an explosive bomb twice.<br>• <strong>Color Bomb:</strong> Match 5 candies in a single straight line to spawn a glowing Color Bomb. Swap it with any regular candy to eliminate every candy of that color from the board!<br>• <strong>Combo Synthesis:</strong> Swap two special candies together (like a Color Bomb + Striped Candy) for massive, board-clearing mega explosions."
            },
            {
                title: "Strategy & High-Score Tactics 🏆",
                content: "• <strong>Work From the Bottom:</strong> Crushing candies at the bottom of the board causes the maximum number of tiles above to fall and rearrange, drastically boosting your chances of free cascades.<br>• <strong>Conserve Your Moves:</strong> Every move left over when you reach the target score triggers 'Sweet Sugar Crush' mode, converting remaining moves into explosive bonus points!<br>• <strong>Target Blockers Early:</strong> If a board contains jelly or chocolate obstacles, prioritize breaking them open early to open up more room for combos."
            }
        ]
    },
    {
        name: "Tic Tac Toe",
        slug: "tic-tac-toe",
        imgUrl: "games/tic-tac-toe/tic_tac_toe_small.webp",
        description: "The classic game of logic, now with a stunning neon design! Challenge a friend or test your wits against our smart AI. Whether you're a beginner or a grandmaster, it's the perfect quick brain workout for all ages.",
        filepathCode: "games/tic-tac-toe/index.html",
        category: ["Logic"],
        tags: [
            "Tic Tac Toe", "Noughts and Crosses", "Classic Board Game", "Logic Puzzle", 
            "2 Player Game", "AI Opponent", "Strategy Game", "Neon Grid", 
            "Quick Play", "Mind Workout", "X and O", "Turn Based Game"
        ],
        howToPlay: [
            {
                title: "How to Play Tic Tac Toe? ⭕❌",
                content: "Tic Tac Toe is the classic test of wits played on a 3x3 neon grid.<br><br>• <strong>Choose Your Symbol:</strong> Play as 'X' or 'O'. Traditionally, 'X' always makes the first move.<br>• <strong>Take Turns:</strong> Players alternate placing their chosen symbol in any empty square on the 3x3 board.<br>• <strong>Victory Condition:</strong> The first player to align 3 of their symbols in a horizontal, vertical, or diagonal row wins the round instantly.<br>• <strong>Draw / Cat's Game:</strong> If all 9 squares are filled without either player achieving 3-in-a-row, the game ends in a strategic stalemate."
            },
            {
                title: "Winning Strategies & Corner Traps 💡",
                content: "• <strong>Claim the Center:</strong> Placing your first move in the center square gives you control over 4 possible winning lines, putting immediate pressure on your opponent.<br>• <strong>The Corner Strategy:</strong> If you go first, taking a corner square sets up the lethal 'Fork' trap—creating two separate winning threats simultaneously that the opponent cannot both block.<br>• <strong>Defensive Blocking:</strong> Always monitor your opponent's symbols. Whenever they get 2-in-a-row, block their third spot immediately before making an offensive move.<br>• <strong>Smart AI Battles:</strong> Practice against our adaptive AI engine to test your theoretical endgame mastery."
            },
            {
                title: "Game Modes & Pro Secrets 🏆",
                content: "• <strong>Solo vs AI:</strong> Challenge different AI difficulty tiers from casual to invincible grandmaster level.<br>• <strong>Local 2-Player:</strong> Pass and play with friends or family on the same phone, tablet, or desktop screen.<br>• <strong>Win Streaks:</strong> Maintain consecutive victories without conceding a defeat to build record-breaking win streaks on your profile."
            }
        ]
    },
    {
        name: "Fruit Slicer",
        slug: "fruit-slicer",
        imgUrl: "games/fruit-slicer/fruit_slice_small.webp",
        description: "Become the ultimate fruit chef! Swipe your way through a cascade of fresh fruits while avoiding dangerous bombs. Chain together massive combos for extra points and show off your blade mastery. Satisfyingly juicy action starts now!",
        filepathCode: "games/fruit-slicer/index.html",
        category: ["Action", "Arcade"],
        tags: [
            "Fruit Slicer", "Ninja Blade", "Fruit Cutting", "Action Arcade", 
            "Slice and Dice", "Fast Reflexes", "Juicy Combos", "Bomb Dodger", 
            "Blade Master", "Casual Action", "Katana Slash", "Fruit Slice Ninja"
        ],
        howToPlay: [
            {
                title: "How to Play Fruit Slicer? 🍉⚔️",
                content: "Test your blade speed and agility by slicing tossed fruit out of mid-air.<br><br>• <strong>Swipe to Slice:</strong> Click and drag your mouse cursor or swipe your finger across the screen to unleash a sharp ninja slash.<br>• <strong>Cut Multiple Fruits:</strong> Slice watermelons, bananas, oranges, apples, and pineapples as they fly across the arena.<br>• <strong>Avoid the Bombs:</strong> Dangerous explosive bombs will randomly launch alongside fruit. Slicing a bomb will immediately detonate it and end your run!<br>• <strong>Don't Drop Fruits:</strong> In classic mode, letting 3 whole fruits drop off the bottom screen un-sliced will result in game over."
            },
            {
                title: "Combos & Critical Slices 🍓💥",
                content: "• <strong>Multi-Fruit Combos:</strong> Slice 3, 4, or 5 fruits in a single unbroken swipe to earn lucrative combo multipliers and flashy graphic effects.<br>• <strong>Critical Slices:</strong> Occasionally, a slice will trigger a golden 'Critical Cut', awarding +10 bonus points on a single fruit.<br>• <strong>Special Frenzy Fruit:</strong> Slice rare glowing fruits to unleash screen-freezes, slow-motion time warps, or massive fruit showers where no bombs appear."
            },
            {
                title: "High Score Mastery & Blade Tips 🏆",
                content: "• <strong>Wait for the Apex:</strong> Instead of slashing wildly at the bottom, wait until tossed fruits reach the peak of their arc where they hang momentarily still. This makes lining up 4-fruit combos effortless.<br>• <strong>Short, Controlled Swipes:</strong> Keep your slashes concise to avoid accidentally skimming past hidden bombs.<br>• <strong>Listen to Audio Cues:</strong> Distinct sound effects warn you when bombs are launched, allowing you to prepare your blade safely."
            }
        ]
    },
    {
        name: "Water Sort Puzzle",
        slug: "water-sort-puzzle",
        imgUrl: "games/water-sort-puzzle/water_sort_puzzle_small.webp",
        description: "Relax and sharpen your mind with this colorful liquid sorting challenge! Pour water between tubes to group matching colors together. It's simple at first, but gets trickier with every level. The ultimate stress-free brain teaser!",
        filepathCode: "games/water-sort-puzzle/index.html",
        category: ["Logic", "Educational"],
        tags: [
            "Water Sort", "Liquid Puzzle", "Color Sorting", "Brain Teaser", 
            "Logic Game", "Relaxing Puzzle", "Tube Challenge", "Mind Game", 
            "Addictive Puzzle", "Stress Relief", "Water Pouring", "Color Tubes"
        ],
        howToPlay: [
            {
                title: "How to Play Water Sort Puzzle? 🧪💧",
                content: "Sort the mixed colored liquids across test tubes until each tube contains only one solid color.<br><br>• <strong>Select a Tube:</strong> Tap on the tube containing the liquid you wish to pour.<br>• <strong>Pour into Target:</strong> Tap another tube to pour the top layer of colored liquid into it.<br>• <strong>The Golden Rule:</strong> You can only pour liquid if both tubes share the same top color AND the destination tube has enough room left.<br>• <strong>Empty Tubes:</strong> You can always pour any liquid into a completely empty tube to create extra working space."
            },
            {
                title: "Strategic Moves & Solving Tactics 💡",
                content: "• <strong>Don't Trap Important Colors:</strong> Avoid burying solitary colors under mismatched layers unless you have an open tube to excavate them later.<br>• <strong>Free Up Empty Tubes:</strong> Having at least one fully empty tube gives you maximum flexibility. Always prioritize consolidating colors to vacate tubes as quickly as possible.<br>• <strong>Work in Reverse:</strong> Look at the bottom layer of tubes. If a tube already has 2 or 3 segments of blue at the bottom, dedicate that tube to becoming the final solid blue tube.<br>• <strong>Use the Restart / Undo Tool:</strong> If you find yourself in an unsolvable gridlock, restart the level or backtrack moves without penalty."
            },
            {
                title: "Brain Training & Progression 🏆",
                content: "• <strong>Zero Timer Pressure:</strong> Enjoy a relaxing, zen atmosphere with no countdown timers or point deductions.<br>• <strong>Increasing Complexity:</strong> Progress through hundreds of stages introducing up to 12 tubes and 8 distinct colors.<br>• <strong>Cognitive Benefits:</strong> Excellent for training working memory, spatial reasoning, and forward planning."
            }
        ]
    },
    {
        name: "Block Ninja",
        slug: "block-ninja",
        imgUrl: "games/block-ninja/block_ninja_small.webp",
        description: "Master the art of the blade! Slice through falling blocks with lightning speed and precise swipes. Avoid the red blocks and keep your combo going to achieve the ultimate high score. Pure, fast-paced arcade action awaits!",
        filepathCode: "games/block-ninja/index.html",
        category: ["Action", "Arcade"],
        tags: [
            "Block Ninja", "Fast Reflexes", "Geometry Slice", "Cyberpunk Arcade", 
            "Block Slasher", "Precision Timing", "Speed Runner", "Cube Cutter", 
            "Action Game", "Hyper Casual", "Neon Slash", "Reflex Test"
        ],
        howToPlay: [
            {
                title: "How to Play Block Ninja? 🥷🧊",
                content: "Slash glowing cyber cubes with lightning reflexes and deadly precision.<br><br>• <strong>Swipe to Strike:</strong> Swipe your finger across touch screens or drag your cursor to carve through incoming geometric blocks.<br>• <strong>Slice Green & Blue Blocks:</strong> Destroy target cubes to accumulate score and power up your ninja gauge.<br>• <strong>Dodge Hazard Blocks:</strong> Never slice glowing crimson red hazard blocks or spike cubes; hitting one breaks your shield!<br>• <strong>Speed Escalation:</strong> As your score climbs, blocks spawn with increased velocity and in more complex geometric patterns."
            },
            {
                title: "Ninja Combos & Power Surges ⚡",
                content: "• <strong>Chain Combos:</strong> Carve through 3 or more blocks in a single diagonal stroke to trigger massive score multipliers.<br>• <strong>Bullet-Time Frenzy:</strong> Slicing rare chronos-blocks slows down time momentarily, letting you sweep the entire screen clean with ease.<br>• <strong>Dual-Slice Mastery:</strong> Use two fingers on mobile devices to slice multiple incoming quadrants simultaneously."
            },
            {
                title: "Survival Tactics & High Scores 🏆",
                content: "• <strong>Stay Centered:</strong> Keep your finger or cursor near the center-bottom of the screen to quickly react in any direction.<br>• <strong>Rhythm is Key:</strong> Treat incoming block waves like a beat-matching rhythm game; slicing to the cadence keeps your movement smooth and prevents overshooting."
            }
        ]
    },
    {
        name: "Tower Blocks",
        slug: "tower-blocks",
        imgUrl: "games/tower-blocks/tower_block_small.webp",
        description: "Reach for the clouds! Build the tallest skyscraper by stacking blocks with perfect timing. Every miss makes your tower thinner, increasing the challenge. How high can you go before the wind takes over? Precision is everything!",
        filepathCode: "games/tower-blocks/index.html",
        category: ["Arcade"],
        tags: [
            "Tower Blocks", "Stacking Game", "Skyscraper Builder", "Timing Challenge", 
            "Precision Game", "Arcade Classic", "Physics Puzzle", "Infinite Stacker", 
            "Casual Fun", "Tap to Stack", "Height Record", "Block Stacker"
        ],
        howToPlay: [
            {
                title: "How to Build the Tallest Skyscraper? 🏗️🏢",
                content: "Construct soaring skyscrapers block by block using precise timing.<br><br>• <strong>Tap to Drop:</strong> A suspended building floor swings horizontally across your tower. Click or tap the screen at the exact moment it aligns with the block below.<br>• <strong>Trim Overhangs:</strong> Any portion of the swinging block that overhangs the edge will be sliced off and dropped into the abyss, making your next building platform smaller!<br>• <strong>The Shrinking Tower:</strong> If your timing slips, the tower gets progressively narrower, making future drops significantly harder.<br>• <strong>Miss & Collapse:</strong> If a block completely misses the tower foundation, your construction run ends!"
            },
            {
                title: "Perfect Placement & Expansion Secrets 💡",
                content: "• <strong>Perfect Alignment Bonus:</strong> Align a block perfectly with zero overhang to hear a harmonious chime. Stack 3 perfect blocks consecutively to grow your platform width back outwards!<br>• <strong>Observe the Swing Pace:</strong> Blocks swing at steady sinusoidal rates. Anticipate where the block will decelerate at the turn-around edges.<br>• <strong>Focus on the Center Line:</strong> Fix your eyes on the center axis of your tower rather than following the moving block with your gaze."
            },
            {
                title: "High Score Achievements 🏆",
                content: "• <strong>Atmospheric Heights:</strong> Reach the clouds, enter the stratosphere, and stack into outer space.<br>• <strong>Multiplier Streaks:</strong> Chaining perfect drops multiplies each floor's point value exponentially.<br>• <strong>Mastery:</strong> Test your patience and precision against your friends' best tower heights."
            }
        ]
    },
    {
        name: "Neon Rider",
        slug: "neon-rider",
        imgUrl: "games/neon-rider/neon_rider_small.webp",
        description: "Buckle up for a high-speed journey through a glowing neon world! Control your futuristic bike, jump over gaps, and dodge obstacles in this pulse-pounding racing game. With vibrant visuals and intense speed, every run is an adrenaline rush!",
        filepathCode: "games/neon-rider/index.html",
        category: ["Action", "Arcade"],
        tags: [
            "Neon Rider", "Cyberpunk Bike", "Futuristic Racer", "Neon Drive", 
            "High Speed Runner", "Obstacle Dodger", "Synthwave Racing", "Gravity Jumper", 
            "Arcade Runner", "Adrenaline Rush", "Light Cycle", "Retro Arcade"
        ],
        howToPlay: [
            {
                title: "How to Drive in Neon Rider? 🏍️🌌",
                content: "Pilot an ultra-fast cyberpunk light-cycle across pulsating synthwave highways.<br><br>• <strong>Steer & Jump:</strong> Use left/right keys or screen arrows to switch lanes. Tap space or the jump button to leap over chasms and spikes.<br>• <strong>Color Matching Track:</strong> Switch your bike's neon aura to match the glowing track color beneath you to maintain maximum grip and speed.<br>• <strong>Dodge Road Hazards:</strong> Evade laser barriers, moving barricades, and sudden track gaps.<br>• <strong>Collect Energy Cores:</strong> Gather luminous energy pellets to fill your turbo boost meter."
            },
            {
                title: "Turbo Boost & In-Air Stunts ⚡",
                content: "• <strong>Unleash Nitro:</strong> Hit the boost button when your gauge is full to rocket forward at supersonic speed, smashing through obstacles invulnerably.<br>• <strong>Air Flips:</strong> Hold the jump button off elevated ramps to perform 360-degree aerial stunts for massive style points.<br>• <strong>Drafting Speed:</strong> Stay directly behind speed lanes to slingshot forward with momentum bonuses."
            },
            {
                title: "Pro Survival Tips 🏆",
                content: "• <strong>Look Far Ahead:</strong> Never stare directly at your bike; focus your eyes 2 to 3 seconds down the track to anticipate upcoming turns.<br>• <strong>Feather Your Steering:</strong> Make subtle micro-adjustments rather than jerky steering motions to keep your bike stable at high Mach velocities."
            }
        ]
    },
    {
        name: "Puzzle Master",
        slug: "puzzle-master",
        imgUrl: "games/puzzle-master/puzzle_master_small.webp",
        description: "The world's favorite jigsaw experience is here! Choose from a vast collection of stunning images and piece them together. With adjustable difficulty levels, it's the perfect way to unwind and focus your mind. Rediscover the joy of puzzling!",
        filepathCode: "games/puzzle-master/index.html",
        category: ["Logic"],
        tags: [
            "Puzzle Master", "Jigsaw Puzzle", "Picture Puzzle", "Brain Trainer", 
            "Relaxing Jigsaw", "Visual Logic", "Art Puzzle", "Mind Workout", 
            "Family Friendly", "Casual Jigsaw", "Photo Puzzle", "Zen Game"
        ],
        howToPlay: [
            {
                title: "How to Play Puzzle Master? 🧩🖼️",
                content: "Piece together breathtaking high-resolution artwork and scenic photos.<br><br>• <strong>Drag & Drop:</strong> Select jigsaw pieces from your tray and drag them onto the canvas.<br>• <strong>Magnetic Snap:</strong> When two matching pieces or a piece and its correct board position come close, they automatically snap together with a satisfying lock sound.<br>• <strong>Group Movement:</strong> Once pieces are snapped together, you can move the entire interconnected cluster as a single unit.<br>• <strong>Piece Rotation:</strong> On advanced difficulty, rotate pieces to their correct orientations before snapping."
            },
            {
                title: "Speed Solving & Pro Strategies 💡",
                content: "• <strong>Build the Borders First:</strong> Always search for pieces with straight edges and corners first. Completing the outer frame gives you a definitive boundary for the entire puzzle.<br>• <strong>Sort by Color & Texture:</strong> Group pieces in your tray by dominant colors (e.g., sky blues, foliage greens, architectural lines).<br>• <strong>Use the Hint Tool:</strong> Stuck on a stubborn section? Toggle the translucent preview image overlay to guide your placement."
            },
            {
                title: "Difficulty Settings & Zen Play 🏆",
                content: "• <strong>Custom Piece Counts:</strong> Choose your challenge level from beginner-friendly 24-piece boards up to complex master puzzles.<br>• <strong>No Time Limits:</strong> Enjoy a peaceful, ambient puzzling session designed for stress-relief and mindfulness."
            }
        ]
    },
    {
        name: "Guess the Quiz!",
        slug: "guess-the-quiz",
        imgUrl: "games/guess-the-quiz/guess_the_quiz_small.webp",
        description: "Think you're a genius? Prove it in this ultimate test of knowledge! Answer hundreds of fun and challenging questions across history, science, pop culture, and more. Compete for the highest score and become the true Quiz Master!",
        filepathCode: "games/guess-the-quiz/index.html",
        category: ["Educational"],
        tags: [
            "Guess the Quiz", "Trivia Game", "General Knowledge", "Brain Quiz", 
            "Educational Game", "Multiple Choice", "Science Quiz", "Pop Culture", 
            "History Trivia", "Quiz Master", "Mind Challenge", "Daily Trivia"
        ],
        howToPlay: [
            {
                title: "How to Play Guess the Quiz? 🎓❓",
                content: "Test your intellect and general knowledge across hundreds of engaging trivia questions.<br><br>• <strong>Read the Prompt:</strong> Each round presents a trivia question from categories like Science, Geography, Entertainment, History, and Sports.<br>• <strong>Select Your Answer:</strong> Tap one of the four multiple-choice options before the round timer expires.<br>• <strong>Instant Feedback:</strong> Correct answers highlight in green and reward points; incorrect choices flash red with the right answer revealed.<br>• <strong>Score Multipliers:</strong> Answering questions rapidly within the first 3 seconds grants bonus speed points."
            },
            {
                title: "Lifelines & Trivia Strategy 💡",
                content: "• <strong>50/50 Lifeline:</strong> Eliminate two wrong answers immediately, giving you a 50% shot at the correct choice.<br>• <strong>Time Freeze:</strong> Pause the ticking clock on tough questions to give yourself extra thinking time.<br>• <strong>Process of Elimination:</strong> Cross out visibly absurd options first to drastically improve your odds on unfamiliar topics."
            },
            {
                title: "Climb the Trivia Leaderboards 🏆",
                content: "• <strong>Streak Rewards:</strong> Build consecutive correct answer streaks to unlock prestigious brain-genius badges.<br>• <strong>Diverse Categories:</strong> Discover fun new facts with every round you play and expand your real-world general knowledge."
            }
        ]
    },
    {
        name: "Hexa Match",
        slug: "hexa-match",
        imgUrl: "games/hexa-match/hexa_match_small.webp",
        description: "Step into a world of hexagonal strategy! Fit colorful blocks onto the board to create and clear full lines. There's no time limit, so take your time and plan the perfect move. A soothing and addictive puzzle experience for everyone!",
        filepathCode: "games/hexa-match/index.html",
        category: ["Logic"],
        tags: [
            "Hexa Match", "Hexagon Puzzle", "Block Match", "Grid Strategy", 
            "Brain Puzzle", "Geometric Game", "Line Clear", "Casual Logic", 
            "Infinite Puzzle", "Zen Match", "Honeycomb Grid", "Board Puzzle"
        ],
        howToPlay: [
            {
                title: "How to Play Hexa Match? 🔷✨",
                content: "A strategic puzzle played on a beautiful hexagonal honeycomb grid.<br><br>• <strong>Drag Hexa Blocks:</strong> Drag sets of geometric hexagonal blocks from the bottom tray onto the board.<br>• <strong>Complete Full Lines:</strong> Arrange tiles to fill full lines across any of the 3 hexagonal axes (horizontal, diagonal-left, diagonal-right).<br>• <strong>Clear & Score:</strong> Filling a line clears all blocks in that row, awarding points and opening up crucial board space.<br>• <strong>Game Over Condition:</strong> If you run out of space to place any of the 3 available block clusters, the game concludes."
            },
            {
                title: "Placement Tactics & Grid Control 💡",
                content: "• <strong>Keep the Center Clear:</strong> The center of the hexagonal board is the intersection of all axes. Cluttering the center cuts off multiple lines—keep it open for large pieces.<br>• <strong>Multi-Line Clears:</strong> Setting up a block that simultaneously completes two or three intersecting lines triggers massive combo multipliers.<br>• <strong>Plan for 3-Piece Batches:</strong> Always inspect all three available shapes in your tray before committing your first placement."
            },
            {
                title: "High-Score Strategies 🏆",
                content: "• <strong>No Time Constraint:</strong> Think several moves ahead without any countdown rush.<br>• <strong>Board Recovery:</strong> Learn to place small 1-piece and 2-piece fillers defensively to break open tight clusters."
            }
        ]
    },
    {
        name: "Genius Memory",
        slug: "genius-memory",
        imgUrl: "games/genius-memory/genius_momory_small.webp",
        description: "Give your brain a premium workout! Flip cards and find matches in this beautifully designed memory trainer. With multiple levels of difficulty, it's a fun way to improve your focus and concentration. How sharp is your memory truly?",
        filepathCode: "games/genius-memory/index.html",
        category: ["Educational", "Logic"],
        tags: [
            "Genius Memory", "Memory Trainer", "Card Matching", "Brain Training", 
            "Concentration Game", "Cognitive Skills", "Flip Cards", "Visual Memory", 
            "Mind Exercise", "Focus Game", "Pair Match", "Brain IQ"
        ],
        howToPlay: [
            {
                title: "How to Play Genius Memory? 🧠🃏",
                content: "Sharpen your visual recall and concentration in this brain-boosting card match game.<br><br>• <strong>Flip Cards:</strong> Click or tap on face-down cards to reveal the hidden illustrations or symbols underneath.<br>• <strong>Find Matching Pairs:</strong> Flip two cards per turn. If the symbols match, they stay face-up and earn points.<br>• <strong>Remember Locations:</strong> If the cards don't match, they flip back face-down. Memorize their positions for future turns!<br>• <strong>Clear the Grid:</strong> Uncover every pair on the board with the fewest moves and fastest time possible."
            },
            {
                title: "Memory Techniques & Tips 💡",
                content: "• <strong>Quadrant Strategy:</strong> Focus on memorizing one section of the board (e.g., top-left) before exploring the rest.<br>• <strong>Mnemonic Associations:</strong> Create quick mental stories linking symbols with their grid coordinates.<br>• <strong>Don't Rush:</strong> Taking a half-second to register each card image prevents careless repeated mis-flips."
            },
            {
                title: "Cognitive Health & Skill Progression 🏆",
                content: "• <strong>Multiple Grid Sizes:</strong> Advance from quick 2x3 warmups to challenging 6x6 expert memory matrices.<br>• <strong>Track Your Stats:</strong> Measure your personal best times and minimum move counts as your recall speed sharpens."
            }
        ]
    },
    {
        name: "Connect Balls",
        slug: "connect-balls",
        imgUrl: "games/connect-balls/connect_balls_small.webp",
        description: "Flow with logic! Connect matching colored balls with smooth lines to fill the entire grid. Paths cannot cross, so you'll need a clear strategy to solve every puzzle. Hundreds of mind-bending levels are waiting for you!",
        filepathCode: "games/connect-balls/index.html",
        category: ["Logic"],
        tags: [
            "Connect Balls", "Color Flow", "Pipe Puzzle", "Dot Connect", 
            "Logic Grid", "Brain Teaser", "Line Puzzle", "Path Finder", 
            "Clean Connect", "Mind Game", "Flow Lines", "Color Link"
        ],
        howToPlay: [
            {
                title: "How to Play Connect Balls? 🔴🔵",
                content: "Connect matching colored dots across the grid without crossing paths.<br><br>• <strong>Draw Connecting Pipes:</strong> Click or drag from a colored ball to its matching partner across the grid tiles.<br>• <strong>Paths Cannot Cross:</strong> Lines cannot intersect, overlap, or branch. If a path crosses another, the previous line breaks!<br>• <strong>100% Board Fill:</strong> To earn a 3-star rating, you must not only connect every colored pair, but also fill every single square on the grid with pipe path.<br>• <strong>Level Completion:</strong> Once every color is connected and the board is completely covered, the level clears."
            },
            {
                title: "Solving Strategies & Path Routing 💡",
                content: "• <strong>Route the Perimeters First:</strong> Connect colors that sit along the outer border around the edges first. This leaves the internal grid open for central connections.<br>• <strong>Follow Forced Paths:</strong> Corner dots often have only one valid exit direction. Identify these forced moves to instantly eliminate guesswork.<br>• <strong>Don't Leave Dead Ends:</strong> Never let empty single-tile islands get closed off by encircling paths."
            },
            {
                title: "Brain Development & Levels 🏆",
                content: "• <strong>Hundreds of Levels:</strong> Progress from simple 5x5 grids to sprawling, complex 10x10 master mazes.<br>• <strong>No Move Limits:</strong> Redraw and adjust your paths freely until you find the perfect layout."
            }
        ]
    },
    {
        name: "Golden Fighter",
        slug: "golden-fighter",
        imgUrl: "games/golden-fighter/golden_fighter_small.webp",
        description: "Enter the arena and claim your glory! Choose your warrior and unleash powerful combos in this intense 2D fighting game. Face off against skilled opponents and master special moves to become the undisputed champion. The fight of your life begins!",
        filepathCode: "games/golden-fighter/index.html",
        category: ["Action"],
        tags: [
            "Golden Fighter", "2D Fighting", "Street Brawl", "Arcade Combat", 
            "Martial Arts", "Warrior Arena", "Combo Fighter", "Retro Brawler", 
            "Action Fighting", "Special Moves", "Brawler Game", "Kung Fu Arena"
        ],
        howToPlay: [
            {
                title: "How to Play Golden Fighter? 🥊🥋",
                content: "Step into the arena and battle fierce martial arts contenders in intense 2D combat.<br><br>• <strong>Movement:</strong> Use arrow keys or on-screen directional pad to move forward, backward, jump, and crouch.<br>• <strong>Attacks:</strong> Press attack buttons to deliver rapid jabs, powerful roundhouse kicks, and sweeping leg strikes.<br>• <strong>Guard & Block:</strong> Hold the back direction away from your opponent to block incoming strikes and minimize chip damage.<br>• <strong>KO Victory:</strong> Deplete your opponent's health bar across 2 out of 3 rounds to claim match victory!"
            },
            {
                title: "Special Moves & Super Combos ⚡",
                content: "• <strong>Energy Gauge:</strong> Landing hits and taking damage charges your glowing Golden Fury meter at the bottom.<br>• <strong>Fireballs & Uppercuts:</strong> Input directional motions followed by attack (e.g., Down + Forward + Punch) to unleash devastating special projectiles.<br>• <strong>Wall Bounces:</strong> Corner your foe against the edge of the stage to chain juggles before they hit the floor."
            },
            {
                title: "Championship Tactics 🏆",
                content: "• <strong>Spacing & Neutral:</strong> Don't charge in recklessly; use long-range poke kicks to test the opponent's defenses.<br>• <strong>Whiff Punish:</strong> When your rival misses a heavy strike, punish their recovery lag with your strongest combo string."
            }
        ]
    },
    {
        name: "Monkey Jump",
        slug: "monkey-jump",
        imgUrl: "games/monkey-jump/monkey_jump_small.webp",
        description: "Leap into adventure with the cheekiest monkey in the jungle! Tap to jump between moving platforms, collect delicious bananas, and avoid tricky traps. See how high you can climb in this endless jumping fun. A perfect game for quick bursts of joy!",
        filepathCode: "games/monkey-jump/index.html",
        category: ["Action", "Arcade"],
        tags: [
            "Monkey Jump", "Endless Hopper", "Platform Jumper", "Jungle Adventure", 
            "Banana Collector", "Casual Arcade", "Bounce Up", "Vertical Runner", 
            "Cute Monkey", "High Score Jumper", "Doodle Jump Style", "Sky Climber"
        ],
        howToPlay: [
            {
                title: "How to Play Monkey Jump? 🐒🌴",
                content: "Guide a bouncy little jungle monkey upward through an endless canopy of moving platforms.<br><br>• <strong>Steer Left & Right:</strong> Tilt your phone or use the left/right arrow keys or mouse to direct the monkey's jumps.<br>• <strong>Automatic Bouncing:</strong> The monkey bounces automatically upon landing on solid tree branches and wooden platforms.<br>• <strong>Screen Wrapping:</strong> Jump through the left edge of the screen to emerge seamlessly on the right side and vice versa!<br>• <strong>Don't Fall Down:</strong> If you miss a platform and plunge below the bottom of the camera, the run is over."
            },
            {
                title: "Jungle Hazards & Power-Ups 🍌🚀",
                content: "• <strong>Collect Bananas:</strong> Grab golden bananas to increase your run score and unlock playful character skins.<br>• <strong>Springs & Trampolines:</strong> Land on bouncy mushrooms and coiled springs to launch into high-altitude super jumps.<br>• <strong>Fragile Branches:</strong> Beware of brown crumbling platforms that break after a single bounce, and moving blue clouds.<br>• <strong>Avoid Jungle Enemies:</strong> Dodge buzzing wasps, thorny vines, and swooping bats by jumping over them."
            },
            {
                title: "Climbing to Record Heights 🏆",
                content: "• <strong>Look One Tier Ahead:</strong> Always spot your landing target while your monkey is still ascending to plan smooth transitions.<br>• <strong>Use Screen Wrapping for Hard Angles:</strong> When platforms are spaced far apart, looping around the screen border is often the safest shortcut."
            }
        ]
    }
];

const isLocalEnv = window.location.hostname === 'localhost' || 
                   window.location.hostname === '127.0.0.1' || 
                   window.location.protocol === 'file:';

function loadCategories() {
    const desktopContainer = document.getElementById("desktopCategories");
    const mobileContainer = document.getElementById("mobileMenu");

    if (!desktopContainer || !mobileContainer) return;

    const categories = new Set(["All"]);

    gamesList.forEach(game => {
        if (game.category) {
            game.category.forEach(cat => {
                categories.add(cat);
            });
        }
    });

    const categoryArray = Array.from(categories);
    const params = new URLSearchParams(window.location.search);
    let catParam = params.get('category');
    if (!catParam) {
        const pathCat = window.location.pathname.split('/').filter(Boolean)[0];
        if (pathCat && categoryArray.some(c => c.toLowerCase() === pathCat.toLowerCase())) {
            catParam = pathCat.toLowerCase();
        }
    }
    const initialCategory = catParam ? (categoryArray.find(c => c.toLowerCase() === catParam.toLowerCase()) || "All") : "All";

    const renderButtons = (container, isMobile) => {
        container.innerHTML = "";
        categoryArray.forEach(cat => {
            const btn = document.createElement("button");

            const baseDesktop = "category-btn px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 backdrop-blur-md border border-white/10 hover:border-primary/50 hover:shadow-glow-sm hover:text-white hover:bg-white/10";
            const baseMobile = "category-btn w-full py-2.5 rounded-2xl text-base font-medium transition-all duration-300 shadow-lg border border-white/20 text-white flex justify-center items-center backdrop-blur-xl transform";

            btn.className = isMobile ? baseMobile : baseDesktop;

            if (isMobile) {
                if (cat === initialCategory) {
                    btn.classList.add("bg-primary", "border-primary", "shadow-glow-md");
                } else {
                    btn.classList.add("bg-white/5");
                }
            } else {
                if (cat === initialCategory) {
                    btn.classList.add("bg-primary", "text-white", "shadow-glow-sm", "border-primary/50");
                } else {
                    btn.classList.add("bg-white/5", "text-muted-foreground");
                }
            }

            btn.textContent = cat;
            btn.dataset.category = cat;
            btn.dataset.isMobile = isMobile;

            btn.addEventListener("click", () => {
                if (isLocalEnv) {
                    window.location.href = cat === "All" ? "index.html" : `index.html?category=${encodeURIComponent(cat.toLowerCase())}`;
                } else {
                    window.location.href = cat === "All" ? "/" : `/${cat.toLowerCase()}`;
                }
            });

            container.appendChild(btn);
        });
    };

    renderButtons(desktopContainer, false);
    renderButtons(mobileContainer, true);
}

function loadGames(selectedCategory = "All") {
    const grid = document.getElementById("gamesGrid");

    if (!grid) {
        return;
    }
    grid.innerHTML = "";

    const filteredGames = selectedCategory === "All"
        ? gamesList
        : gamesList.filter(game => game.category && game.category.includes(selectedCategory));

    filteredGames.forEach(game => {
        const card = document.createElement("div");
        card.className = "group w-full max-w-sm mx-auto border border-white/20 rounded-3xl overflow-hidden cursor-pointer bg-white/5 backdrop-blur-xl md:hover:bg-white/10 md:hover:border-primary/50 transition-all duration-300 flex flex-col items-center justify-center p-2";

        card.innerHTML = `
            <div class="relative w-full aspect-square rounded-2xl overflow-hidden shadow-inner">
                <img src="${game.imgUrl}" alt="${game.name}" loading="lazy" class="w-full h-full object-cover md:group-hover:scale-[1.07] transition-transform duration-500">
            </div>
            <div class="w-full text-center pt-3 pb-1 md:pt-4 md:pb-2">
                <h3 class="font-medium md:font-extrabold text-white text-base md:text-lg md:tracking-wide drop-shadow-sm md:group-hover:text-primary transition-colors">${game.name}</h3>
            </div>
        `;

        card.addEventListener("click", () => {
            window.location.href = isLocalEnv ? `details.html?game=${game.slug}` : `/details/${game.slug}`;
        });
        grid.appendChild(card);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    // Handle generic document start correctly parsing URL path
    const urlParams = new URLSearchParams(window.location.search);
    let catParam = urlParams.get('category');

    // Dynamically build allowed categories from gamesList
    const allowedCategories = Array.from(new Set(["All"].concat(
        gamesList.flatMap(g => g.category || [])
    )));

    if (!catParam) {
        const pathParts = window.location.pathname.split('/').filter(Boolean);
        if (pathParts.length === 1) {
            const pathCat = pathParts[0];
            const exemptPages = ['about-us', 'privacy-policy', 'terms-conditions', 'contact-us', 'faq', 'how-to-play', 'details', '404'];
            if (allowedCategories.some(c => c.toLowerCase() === pathCat.toLowerCase())) {
                catParam = pathCat.toLowerCase();
            } else if (!isLocalEnv && !window.location.pathname.includes('.html') && !exemptPages.includes(pathCat.toLowerCase())) {
                window.location.href = isLocalEnv ? "404.html" : "/404";
                return;
            }
        }
    }
    const category = catParam ? (allowedCategories.find(c => c.toLowerCase() === catParam.toLowerCase()) || "All") : "All";

    loadCategories();
    loadGames(category);
});


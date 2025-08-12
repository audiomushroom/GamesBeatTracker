# GamesBeat Tracker 🎮

A modern web application for tracking your completed video games, similar to Backloggd. Built with Next.js, TypeScript, and Tailwind CSS.

## Features ✨

- **Game Search**: Search for games to add to your collection
- **Completed Games List**: Track all the games you've finished
- **Game Ratings**: Rate your completed games with a 5-star system
- **Game Details**: Store platform, genre, and completion date information
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Clean, intuitive interface with smooth animations

## Tech Stack 🛠️

- **Frontend**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Heroicons
- **State Management**: React Hooks (useState)

## Getting Started 🚀

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd games-beat-tracker
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage 📖

### Adding Games to Your Collection

1. Use the search bar to find games
2. Click "Add to Completed" on any game you want to track
3. The game will be added to your completed games list

### Managing Your Collection

- **Rate Games**: Click on the star rating system to give games 1-5 stars
- **Remove Games**: Click the "Remove" button to delete games from your list
- **View Details**: See platform, genre, and completion date for each game

### Search Functionality

- Type game names in the search bar
- Press Enter or click Search to find games
- Currently uses mock data (can be integrated with real game APIs)

## Project Structure 📁

```
src/
├── app/
│   ├── layout.tsx      # Root layout component
│   ├── page.tsx        # Main page with game tracking interface
│   └── globals.css     # Global styles and Tailwind imports
├── components/         # Reusable components (future)
└── types/             # TypeScript type definitions (future)
```

## Future Enhancements 🚧

- [ ] Integration with real game databases (IGDB, RAWG)
- [ ] User authentication and profiles
- [ ] Game wishlist functionality
- [ ] Playtime tracking
- [ ] Game reviews and notes
- [ ] Export/import functionality
- [ ] Dark mode support
- [ ] Mobile app version

## Contributing 🤝

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License 📄

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments 🙏

- Inspired by [Backloggd](https://www.backloggd.com/)
- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons from [Heroicons](https://heroicons.com/)

---

Happy gaming! 🎮✨

'use client'

import { useState } from 'react'
import { Play, Pause, SkipBack, SkipForward, Volume2, Heart, Shuffle, Repeat, Music, Home, Search, Library, LogIn, User } from 'lucide-react'

// Dados mockados
const playlists = [
  { id: 1, name: 'Minhas Favoritas', count: 24 },
  { id: 2, name: 'Rock Clássico', count: 18 },
  { id: 3, name: 'Chill Vibes', count: 32 },
  { id: 4, name: 'Workout Mix', count: 15 },
  { id: 5, name: 'Jazz & Blues', count: 21 },
]

const songs = [
  { id: 1, title: 'Bohemian Rhapsody', artist: 'Queen', album: 'A Night at the Opera', duration: '5:55', playlistId: 1 },
  { id: 2, title: 'Stairway to Heaven', artist: 'Led Zeppelin', album: 'Led Zeppelin IV', duration: '8:02', playlistId: 2 },
  { id: 3, title: 'Hotel California', artist: 'Eagles', album: 'Hotel California', duration: '6:30', playlistId: 2 },
  { id: 4, title: 'Imagine', artist: 'John Lennon', album: 'Imagine', duration: '3:03', playlistId: 1 },
  { id: 5, title: 'Billie Jean', artist: 'Michael Jackson', album: 'Thriller', duration: '4:54', playlistId: 1 },
  { id: 6, title: 'Sweet Child O Mine', artist: 'Guns N Roses', album: 'Appetite for Destruction', duration: '5:56', playlistId: 2 },
  { id: 7, title: 'Smells Like Teen Spirit', artist: 'Nirvana', album: 'Nevermind', duration: '5:01', playlistId: 1 },
  { id: 8, title: 'Come Together', artist: 'The Beatles', album: 'Abbey Road', duration: '4:20', playlistId: 1 },
  { id: 9, title: 'Purple Haze', artist: 'Jimi Hendrix', album: 'Are You Experienced', duration: '2:50', playlistId: 2 },
  { id: 10, title: 'Take Five', artist: 'Dave Brubeck', album: 'Time Out', duration: '5:24', playlistId: 5 },
]

type TabType = 'home' | 'search' | 'library' | 'login'

export default function VibeWave() {
  const [activeTab, setActiveTab] = useState<TabType>('home')
  const [selectedPlaylist, setSelectedPlaylist] = useState(1)
  const [currentSong, setCurrentSong] = useState(songs[0])
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(70)
  const [isShuffle, setIsShuffle] = useState(false)
  const [repeatMode, setRepeatMode] = useState(0)
  const [likedSongs, setLikedSongs] = useState<number[]>([1, 4, 7])
  const [searchQuery, setSearchQuery] = useState('')

  const filteredSongs = songs.filter(song => song.playlistId === selectedPlaylist)
  const searchResults = songs.filter(song => 
    song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    song.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
    song.album.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const handleSongSelect = (song: typeof songs[0]) => {
    setCurrentSong(song)
    setIsPlaying(true)
  }

  const handleNext = () => {
    const currentIndex = filteredSongs.findIndex(s => s.id === currentSong.id)
    const nextIndex = (currentIndex + 1) % filteredSongs.length
    setCurrentSong(filteredSongs[nextIndex])
  }

  const handlePrevious = () => {
    const currentIndex = filteredSongs.findIndex(s => s.id === currentSong.id)
    const prevIndex = currentIndex === 0 ? filteredSongs.length - 1 : currentIndex - 1
    setCurrentSong(filteredSongs[prevIndex])
  }

  const toggleLike = (songId: number) => {
    setLikedSongs(prev => 
      prev.includes(songId) 
        ? prev.filter(id => id !== songId)
        : [...prev, songId]
    )
  }

  const toggleRepeat = () => {
    setRepeatMode((prev) => (prev + 1) % 3)
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="p-4 sm:p-6 lg:p-8">
            <div className="mb-6 lg:mb-8">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2">
                {playlists.find(p => p.id === selectedPlaylist)?.name}
              </h2>
              <p className="text-gray-400 text-sm sm:text-base">
                {filteredSongs.length} músicas
              </p>
            </div>

            <div className="space-y-1">
              {filteredSongs.map((song, index) => (
                <div
                  key={song.id}
                  onClick={() => handleSongSelect(song)}
                  className={`group grid grid-cols-[auto_1fr_auto] sm:grid-cols-[auto_1fr_1fr_auto_auto] gap-2 sm:gap-4 items-center p-2 sm:p-3 rounded-md cursor-pointer transition-colors ${
                    currentSong.id === song.id
                      ? 'bg-gray-800'
                      : 'hover:bg-gray-800/50'
                  }`}
                >
                  <div className="w-8 sm:w-10 text-center">
                    {currentSong.id === song.id && isPlaying ? (
                      <div className="flex gap-0.5 items-center justify-center">
                        <div className="w-1 h-3 bg-[#1DB954] animate-pulse" style={{ animationDelay: '0ms' }}></div>
                        <div className="w-1 h-4 bg-[#1DB954] animate-pulse" style={{ animationDelay: '150ms' }}></div>
                        <div className="w-1 h-2 bg-[#1DB954] animate-pulse" style={{ animationDelay: '300ms' }}></div>
                      </div>
                    ) : (
                      <span className={`text-xs sm:text-sm ${currentSong.id === song.id ? 'text-[#1DB954]' : 'text-gray-400'}`}>
                        {index + 1}
                      </span>
                    )}
                  </div>
                  
                  <div className="min-w-0">
                    <div className={`font-medium text-sm sm:text-base truncate ${currentSong.id === song.id ? 'text-[#1DB954]' : 'text-white'}`}>
                      {song.title}
                    </div>
                    <div className="text-xs sm:text-sm text-gray-400 truncate">{song.artist}</div>
                  </div>

                  <div className="hidden sm:block text-sm text-gray-400 truncate">
                    {song.album}
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      toggleLike(song.id)
                    }}
                    className="hidden sm:block opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        likedSongs.includes(song.id)
                          ? 'fill-[#1DB954] text-[#1DB954]'
                          : 'text-gray-400 hover:text-white'
                      }`}
                    />
                  </button>

                  <div className="text-xs sm:text-sm text-gray-400 text-right">
                    {song.duration}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 'search':
        return (
          <div className="p-4 sm:p-6 lg:p-8">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">Buscar</h2>
            
            <div className="mb-8">
              <input
                type="text"
                placeholder="O que você quer ouvir?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white text-black px-4 py-3 rounded-full text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#1DB954]"
              />
            </div>

            {searchQuery ? (
              <div>
                <h3 className="text-xl font-bold mb-4">Resultados</h3>
                <div className="space-y-1">
                  {searchResults.length > 0 ? (
                    searchResults.map((song) => (
                      <div
                        key={song.id}
                        onClick={() => handleSongSelect(song)}
                        className="group grid grid-cols-[auto_1fr_auto] gap-2 sm:gap-4 items-center p-2 sm:p-3 rounded-md cursor-pointer hover:bg-gray-800/50 transition-colors"
                      >
                        <div className="w-12 h-12 bg-gray-800 rounded flex items-center justify-center">
                          <Music className="w-6 h-6 text-gray-400" />
                        </div>
                        
                        <div className="min-w-0">
                          <div className="font-medium text-sm sm:text-base truncate">{song.title}</div>
                          <div className="text-xs sm:text-sm text-gray-400 truncate">{song.artist}</div>
                        </div>

                        <div className="text-xs sm:text-sm text-gray-400">
                          {song.duration}
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-400 text-center py-8">Nenhum resultado encontrado</p>
                  )}
                </div>
              </div>
            ) : (
              <div>
                <h3 className="text-xl font-bold mb-4">Navegar por categorias</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {['Rock', 'Pop', 'Jazz', 'Eletrônica', 'Hip Hop', 'Clássica', 'Reggae', 'Blues'].map((genre) => (
                    <div
                      key={genre}
                      className="aspect-square bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg p-4 cursor-pointer hover:scale-105 transition-transform flex items-end"
                    >
                      <h4 className="font-bold text-lg sm:text-xl">{genre}</h4>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )

      case 'library':
        return (
          <div className="p-4 sm:p-6 lg:p-8">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">Sua Biblioteca</h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-bold mb-4">Playlists</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {playlists.map((playlist) => (
                    <div
                      key={playlist.id}
                      onClick={() => {
                        setSelectedPlaylist(playlist.id)
                        setActiveTab('home')
                      }}
                      className="bg-gray-800/50 p-4 rounded-lg cursor-pointer hover:bg-gray-800 transition-colors"
                    >
                      <div className="w-full aspect-square bg-gray-700 rounded-lg mb-4 flex items-center justify-center">
                        <Music className="w-12 h-12 text-gray-400" />
                      </div>
                      <h4 className="font-bold mb-1">{playlist.name}</h4>
                      <p className="text-sm text-gray-400">{playlist.count} músicas</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4">Músicas Curtidas</h3>
                <div className="space-y-1">
                  {songs.filter(song => likedSongs.includes(song.id)).map((song) => (
                    <div
                      key={song.id}
                      onClick={() => handleSongSelect(song)}
                      className="group grid grid-cols-[auto_1fr_auto] gap-2 sm:gap-4 items-center p-2 sm:p-3 rounded-md cursor-pointer hover:bg-gray-800/50 transition-colors"
                    >
                      <div className="w-12 h-12 bg-gray-800 rounded flex items-center justify-center">
                        <Music className="w-6 h-6 text-gray-400" />
                      </div>
                      
                      <div className="min-w-0">
                        <div className="font-medium text-sm sm:text-base truncate">{song.title}</div>
                        <div className="text-xs sm:text-sm text-gray-400 truncate">{song.artist}</div>
                      </div>

                      <Heart className="w-5 h-5 fill-[#1DB954] text-[#1DB954]" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )

      case 'login':
        return (
          <div className="p-4 sm:p-6 lg:p-8 flex items-center justify-center min-h-[calc(100vh-200px)]">
            <div className="w-full max-w-md">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-[#1DB954] rounded-full mb-4">
                  <Music className="w-10 h-10 text-black" />
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold mb-2">Entrar no VibeWave</h2>
                <p className="text-gray-400">Continue sua jornada musical</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="seu@email.com"
                    className="w-full bg-gray-800 text-white px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1DB954]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Senha</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full bg-gray-800 text-white px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1DB954]"
                  />
                </div>

                <button className="w-full bg-[#1DB954] text-black font-bold py-3 rounded-full hover:scale-105 transition-transform">
                  Entrar
                </button>

                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-700"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-black text-gray-400">ou</span>
                  </div>
                </div>

                <button className="w-full bg-white text-black font-bold py-3 rounded-full hover:scale-105 transition-transform flex items-center justify-center gap-2">
                  <User className="w-5 h-5" />
                  Continuar com Google
                </button>

                <p className="text-center text-sm text-gray-400 mt-6">
                  Não tem uma conta?{' '}
                  <button className="text-[#1DB954] hover:underline font-medium">
                    Cadastre-se
                  </button>
                </p>
              </div>
            </div>
          </div>
        )
    }
  }

  return (
    <div className="h-screen bg-black text-white flex flex-col overflow-hidden">
      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar Desktop */}
        <aside className="hidden lg:flex w-64 bg-[#000000] border-r border-gray-800 flex-col">
          <div className="p-6">
            <h1 className="text-2xl font-bold text-[#1DB954] flex items-center gap-2">
              <Music className="w-8 h-8" />
              VibeWave
            </h1>
          </div>

          <nav className="flex-1 overflow-y-auto px-3">
            <div className="space-y-1 mb-6">
              <button
                onClick={() => setActiveTab('home')}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                  activeTab === 'home'
                    ? 'bg-gray-800 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Home className="w-5 h-5" />
                <span className="font-medium">Início</span>
              </button>

              <button
                onClick={() => setActiveTab('search')}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                  activeTab === 'search'
                    ? 'bg-gray-800 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Search className="w-5 h-5" />
                <span className="font-medium">Buscar</span>
              </button>

              <button
                onClick={() => setActiveTab('library')}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                  activeTab === 'library'
                    ? 'bg-gray-800 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Library className="w-5 h-5" />
                <span className="font-medium">Biblioteca</span>
              </button>
            </div>

            <h2 className="px-3 mb-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Suas Playlists
            </h2>
            <div className="space-y-1">
              {playlists.map((playlist) => (
                <button
                  key={playlist.id}
                  onClick={() => {
                    setSelectedPlaylist(playlist.id)
                    setActiveTab('home')
                  }}
                  className={`w-full text-left px-3 py-2 rounded-md transition-colors ${
                    selectedPlaylist === playlist.id && activeTab === 'home'
                      ? 'bg-[#1DB954] text-white'
                      : 'text-gray-300 hover:bg-gray-800'
                  }`}
                >
                  <div className="font-medium">{playlist.name}</div>
                  <div className="text-xs text-gray-400">{playlist.count} músicas</div>
                </button>
              ))}
            </div>
          </nav>
        </aside>

        {/* Main Area */}
        <main className="flex-1 overflow-y-auto bg-gradient-to-b from-[#1DB954]/20 to-black pb-32 lg:pb-32">
          {renderContent()}
        </main>
      </div>

      {/* Bottom Navigation Mobile */}
      <div className="lg:hidden fixed bottom-20 left-0 right-0 bg-[#000000] border-t border-gray-800 px-2 py-2 z-40">
        <div className="flex items-center justify-around">
          <button
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center gap-1 px-4 py-2 ${
              activeTab === 'home' ? 'text-[#1DB954]' : 'text-gray-400'
            }`}
          >
            <Home className="w-6 h-6" />
            <span className="text-xs font-medium">Início</span>
          </button>

          <button
            onClick={() => setActiveTab('search')}
            className={`flex flex-col items-center gap-1 px-4 py-2 ${
              activeTab === 'search' ? 'text-[#1DB954]' : 'text-gray-400'
            }`}
          >
            <Search className="w-6 h-6" />
            <span className="text-xs font-medium">Buscar</span>
          </button>

          <button
            onClick={() => setActiveTab('library')}
            className={`flex flex-col items-center gap-1 px-4 py-2 ${
              activeTab === 'library' ? 'text-[#1DB954]' : 'text-gray-400'
            }`}
          >
            <Library className="w-6 h-6" />
            <span className="text-xs font-medium">Biblioteca</span>
          </button>

          <button
            onClick={() => setActiveTab('login')}
            className={`flex flex-col items-center gap-1 px-4 py-2 ${
              activeTab === 'login' ? 'text-[#1DB954]' : 'text-gray-400'
            }`}
          >
            <LogIn className="w-6 h-6" />
            <span className="text-xs font-medium">Entrar</span>
          </button>
        </div>
      </div>

      {/* Player Controls - Fixed Bottom */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#181818] border-t border-gray-800 px-2 sm:px-4 py-2 sm:py-3 z-50">
        <div className="flex flex-col gap-2">
          {/* Mobile: Song Info + Like */}
          <div className="flex items-center justify-between gap-2 lg:hidden">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <div className="w-10 h-10 bg-gray-800 rounded flex items-center justify-center flex-shrink-0">
                <Music className="w-5 h-5 text-gray-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm truncate">{currentSong.title}</div>
                <div className="text-xs text-gray-400 truncate">{currentSong.artist}</div>
              </div>
            </div>
            <button
              onClick={() => toggleLike(currentSong.id)}
              className="flex-shrink-0"
            >
              <Heart
                className={`w-5 h-5 ${
                  likedSongs.includes(currentSong.id)
                    ? 'fill-[#1DB954] text-[#1DB954]'
                    : 'text-gray-400'
                }`}
              />
            </button>
          </div>

          {/* Desktop: Full Layout */}
          <div className="hidden lg:flex items-center justify-between gap-4">
            {/* Current Song Info */}
            <div className="flex items-center gap-4 w-1/4 min-w-[180px]">
              <div className="w-14 h-14 bg-gray-800 rounded flex items-center justify-center">
                <Music className="w-6 h-6 text-gray-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium truncate">{currentSong.title}</div>
                <div className="text-sm text-gray-400 truncate">{currentSong.artist}</div>
              </div>
              <button
                onClick={() => toggleLike(currentSong.id)}
                className="flex-shrink-0"
              >
                <Heart
                  className={`w-5 h-5 ${
                    likedSongs.includes(currentSong.id)
                      ? 'fill-[#1DB954] text-[#1DB954]'
                      : 'text-gray-400 hover:text-white'
                  }`}
                />
              </button>
            </div>

            {/* Playback Controls */}
            <div className="flex flex-col items-center gap-2 flex-1 max-w-2xl">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setIsShuffle(!isShuffle)}
                  className={`transition-colors ${
                    isShuffle ? 'text-[#1DB954]' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <Shuffle className="w-4 h-4" />
                </button>

                <button
                  onClick={handlePrevious}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <SkipBack className="w-5 h-5" />
                </button>

                <button
                  onClick={handlePlayPause}
                  className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform"
                >
                  {isPlaying ? (
                    <Pause className="w-5 h-5 text-black" fill="black" />
                  ) : (
                    <Play className="w-5 h-5 text-black ml-0.5" fill="black" />
                  )}
                </button>

                <button
                  onClick={handleNext}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <SkipForward className="w-5 h-5" />
                </button>

                <button
                  onClick={toggleRepeat}
                  className={`transition-colors ${
                    repeatMode > 0 ? 'text-[#1DB954]' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <Repeat className="w-4 h-4" />
                  {repeatMode === 2 && (
                    <span className="absolute text-[10px] font-bold">1</span>
                  )}
                </button>
              </div>

              {/* Progress Bar */}
              <div className="flex items-center gap-2 w-full">
                <span className="text-xs text-gray-400 w-10 text-right">2:34</span>
                <div className="flex-1 h-1 bg-gray-600 rounded-full overflow-hidden group cursor-pointer">
                  <div className="h-full bg-gray-400 group-hover:bg-[#1DB954] transition-colors" style={{ width: '45%' }}></div>
                </div>
                <span className="text-xs text-gray-400 w-10">{currentSong.duration}</span>
              </div>
            </div>

            {/* Volume Control */}
            <div className="flex items-center gap-2 w-1/4 justify-end min-w-[180px]">
              <Volume2 className="w-5 h-5 text-gray-400" />
              <input
                type="range"
                min="0"
                max="100"
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className="w-24 h-1 bg-gray-600 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white hover:[&::-webkit-slider-thumb]:scale-110"
              />
              <span className="text-xs text-gray-400 w-8">{volume}%</span>
            </div>
          </div>

          {/* Mobile: Playback Controls */}
          <div className="flex flex-col items-center gap-2 lg:hidden">
            <div className="flex items-center justify-center gap-6">
              <button
                onClick={() => setIsShuffle(!isShuffle)}
                className={`transition-colors ${
                  isShuffle ? 'text-[#1DB954]' : 'text-gray-400'
                }`}
              >
                <Shuffle className="w-4 h-4" />
              </button>

              <button
                onClick={handlePrevious}
                className="text-gray-400"
              >
                <SkipBack className="w-6 h-6" />
              </button>

              <button
                onClick={handlePlayPause}
                className="w-12 h-12 bg-white rounded-full flex items-center justify-center"
              >
                {isPlaying ? (
                  <Pause className="w-6 h-6 text-black" fill="black" />
                ) : (
                  <Play className="w-6 h-6 text-black ml-0.5" fill="black" />
                )}
              </button>

              <button
                onClick={handleNext}
                className="text-gray-400"
              >
                <SkipForward className="w-6 h-6" />
              </button>

              <button
                onClick={toggleRepeat}
                className={`transition-colors ${
                  repeatMode > 0 ? 'text-[#1DB954]' : 'text-gray-400'
                }`}
              >
                <Repeat className="w-4 h-4" />
              </button>
            </div>

            {/* Progress Bar Mobile */}
            <div className="flex items-center gap-2 w-full">
              <span className="text-[10px] text-gray-400">2:34</span>
              <div className="flex-1 h-1 bg-gray-600 rounded-full overflow-hidden">
                <div className="h-full bg-[#1DB954]" style={{ width: '45%' }}></div>
              </div>
              <span className="text-[10px] text-gray-400">{currentSong.duration}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

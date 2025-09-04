import React, { useState } from 'react';

const EmojiStorySpinner = () => {
  // Emoji data with labels
  const emojiData = {
    characters: [
      { emoji: '👑', label: 'King/Queen' },
      { emoji: '🧙‍♀️', label: 'Wizard' },
      { emoji: '🤖', label: 'Robot' },
      { emoji: '🐱', label: 'Cat' },
      { emoji: '🦸‍♂️', label: 'Superhero' },
      { emoji: '👨‍🚀', label: 'Astronaut' },
      { emoji: '🧚‍♀️', label: 'Fairy' },
      { emoji: '🐺', label: 'Wolf' },
      { emoji: '🧝‍♀️', label: 'Elf' },
      { emoji: '🐉', label: 'Dragon' },
      { emoji: '👨‍🍳', label: 'Chef' },
      { emoji: '🦄', label: 'Unicorn' }
    ],
    settings: [
      { emoji: '🏰', label: 'Castle' },
      { emoji: '🌲', label: 'Forest' },
      { emoji: '🏖️', label: 'Beach' },
      { emoji: '🚀', label: 'Space' },
      { emoji: '🏔️', label: 'Mountain' },
      { emoji: '🏠', label: 'House' },
      { emoji: '🌆', label: 'City' },
      { emoji: '🎪', label: 'Circus' },
      { emoji: '🏫', label: 'School' },
      { emoji: '🌋', label: 'Volcano' },
      { emoji: '🏝️', label: 'Island' },
      { emoji: '🎢', label: 'Amusement Park' }
    ],
    objects: [
      { emoji: '⚔️', label: 'Sword' },
      { emoji: '💎', label: 'Diamond' },
      { emoji: '📚', label: 'Books' },
      { emoji: '🗝️', label: 'Key' },
      { emoji: '🎸', label: 'Guitar' },
      { emoji: '🔮', label: 'Crystal Ball' },
      { emoji: '⚽', label: 'Soccer Ball' },
      { emoji: '🎁', label: 'Gift' },
      { emoji: '🧭', label: 'Compass' },
      { emoji: '🎨', label: 'Paint Brush' },
      { emoji: '📸', label: 'Camera' },
      { emoji: '🎭', label: 'Mask' }
    ],
    actions: [
      { emoji: '💥', label: 'Explosion' },
      { emoji: '❤️', label: 'Love' },
      { emoji: '🌟', label: 'Magic/Wonder' },
      { emoji: '⚡', label: 'Lightning' },
      { emoji: '😱', label: 'Surprise' },
      { emoji: '🎉', label: 'Celebration' },
      { emoji: '💭', label: 'Thinking' },
      { emoji: '🏃‍♀️', label: 'Running' },
      { emoji: '😴', label: 'Sleeping' },
      { emoji: '🎯', label: 'Target/Goal' },
      { emoji: '🌪️', label: 'Tornado' },
      { emoji: '🔍', label: 'Searching' }
    ]
  };

  // State for current displayed emojis
  const [currentEmojis, setCurrentEmojis] = useState({
    character1: emojiData.characters[0],
    character2: emojiData.characters[1],
    setting: emojiData.settings[0],
    objects: emojiData.objects[0],
    actions: emojiData.actions[0]
  });

  // State for spinning animations
  const [isSpinning, setIsSpinning] = useState({
    character1: false,
    character2: false,
    setting: false,
    objects: false,
    actions: false
  });

  // Helper functions for word banks
  const getCharacterWords = (characterType) => {
    const characterWords = {
      'King/Queen': ['royal', 'powerful', 'ruler', 'crown', 'palace', 'commands', 'leads'],
      'Wizard': ['magical', 'wise', 'mysterious', 'spell', 'wand', 'potion', 'ancient'],
      'Robot': ['mechanical', 'beeping', 'metal', 'circuits', 'technology', 'artificial', 'programmed'],
      'Cat': ['furry', 'playful', 'curious', 'whiskers', 'purring', 'climbing', 'hunting'],
      'Superhero': ['brave', 'strong', 'heroic', 'cape', 'powers', 'saves', 'protects'],
      'Astronaut': ['space', 'brave', 'explorer', 'helmet', 'rocket', 'zero gravity', 'mission'],
      'Fairy': ['tiny', 'magical', 'wings', 'sparkles', 'enchanted', 'flying', 'wishes'],
      'Wolf': ['wild', 'howling', 'pack', 'forest', 'hunting', 'fierce', 'loyal'],
      'Elf': ['pointed ears', 'nature', 'graceful', 'archery', 'forest', 'immortal', 'wise'],
      'Dragon': ['fire', 'flying', 'scales', 'treasure', 'ancient', 'powerful', 'roaring'],
      'Chef': ['cooking', 'delicious', 'kitchen', 'recipe', 'tasting', 'creative', 'skilled'],
      'Unicorn': ['magical', 'horn', 'pure', 'rainbow', 'healing', 'rare', 'beautiful']
    };
    return characterWords[characterType] || ['brave', 'kind', 'smart', 'helpful', 'curious'];
  };

  const getSettingWords = (settingType) => {
    const settingWords = {
      'Castle': ['stone walls', 'towers', 'moat', 'royal', 'medieval', 'grand', 'ancient'],
      'Forest': ['trees', 'wildlife', 'peaceful', 'mysterious', 'green', 'natural', 'quiet'],
      'Beach': ['sand', 'waves', 'sunny', 'seashells', 'ocean', 'relaxing', 'tropical'],
      'Space': ['stars', 'planets', 'dark', 'endless', 'cold', 'mysterious', 'vast'],
      'Mountain': ['high', 'rocky', 'snow', 'peaks', 'climbing', 'fresh air', 'challenging'],
      'House': ['cozy', 'familiar', 'comfortable', 'rooms', 'family', 'safe', 'warm'],
      'City': ['busy', 'buildings', 'people', 'noisy', 'lights', 'modern', 'crowded'],
      'Circus': ['colorful', 'entertaining', 'tent', 'performers', 'exciting', 'magical', 'fun'],
      'School': ['learning', 'students', 'classrooms', 'books', 'friends', 'teachers', 'knowledge'],
      'Volcano': ['hot', 'dangerous', 'lava', 'erupting', 'smoke', 'rocky', 'powerful'],
      'Island': ['surrounded by water', 'tropical', 'isolated', 'paradise', 'peaceful', 'small'],
      'Amusement Park': ['rides', 'fun', 'exciting', 'games', 'crowds', 'thrilling', 'colorful']
    };
    return settingWords[settingType] || ['interesting', 'unique', 'special', 'important', 'memorable'];
  };

  const getObjectWords = (objectType) => {
    const objectWords = {
      'Sword': ['sharp', 'metal', 'weapon', 'fighting', 'shiny', 'powerful', 'ancient'],
      'Diamond': ['sparkling', 'valuable', 'precious', 'shiny', 'rare', 'beautiful', 'treasure'],
      'Books': ['knowledge', 'stories', 'learning', 'pages', 'wisdom', 'information', 'reading'],
      'Key': ['unlocking', 'opening', 'secret', 'metal', 'important', 'access', 'mystery'],
      'Guitar': ['music', 'strings', 'playing', 'melody', 'singing', 'rhythm', 'entertaining'],
      'Crystal Ball': ['fortune telling', 'future', 'magic', 'mysterious', 'glowing', 'predictions'],
      'Soccer Ball': ['sports', 'kicking', 'game', 'team', 'fun', 'exercise', 'competition'],
      'Gift': ['surprise', 'present', 'wrapped', 'special', 'celebration', 'thoughtful', 'exciting'],
      'Compass': ['direction', 'navigation', 'north', 'lost', 'finding way', 'exploring', 'guidance'],
      'Paint Brush': ['art', 'creating', 'colors', 'painting', 'creative', 'messy', 'beautiful'],
      'Camera': ['pictures', 'memories', 'capturing', 'moments', 'flash', 'recording', 'photography'],
      'Mask': ['hiding', 'disguise', 'mysterious', 'costume', 'character', 'secret', 'covering']
    };
    return objectWords[objectType] || ['useful', 'important', 'interesting', 'special', 'valuable'];
  };

  const getActionWords = (actionType) => {
    const actionWords = {
      'Explosion': ['loud', 'sudden', 'dangerous', 'shocking', 'powerful', 'destructive', 'unexpected'],
      'Love': ['caring', 'happy', 'warm', 'together', 'friendship', 'kindness', 'affection'],
      'Magic/Wonder': ['amazing', 'mysterious', 'enchanting', 'impossible', 'miraculous', 'spellbinding'],
      'Lightning': ['fast', 'bright', 'electric', 'storm', 'quick', 'powerful', 'striking'],
      'Surprise': ['unexpected', 'shocked', 'amazed', 'startled', 'sudden', 'astonished', 'wow'],
      'Celebration': ['happy', 'party', 'joyful', 'dancing', 'cheering', 'festive', 'exciting'],
      'Thinking': ['wondering', 'planning', 'considering', 'puzzled', 'contemplating', 'deciding'],
      'Running': ['fast', 'hurrying', 'escaping', 'exercising', 'chasing', 'rushing', 'moving'],
      'Sleeping': ['tired', 'dreaming', 'peaceful', 'resting', 'quiet', 'comfortable', 'snoring'],
      'Target/Goal': ['aiming', 'focused', 'determined', 'achieving', 'success', 'winning', 'trying'],
      'Tornado': ['spinning', 'windy', 'destructive', 'powerful', 'swirling', 'dangerous', 'chaotic'],
      'Searching': ['looking', 'hunting', 'exploring', 'finding', 'investigating', 'seeking', 'discovering']
    };
    return actionWords[actionType] || ['exciting', 'important', 'interesting', 'meaningful', 'significant'];
  };

  // Function to get random emoji from category
  const getRandomEmoji = (category) => {
    const items = emojiData[category];
    return items[Math.floor(Math.random() * items.length)];
  };

  // Spin function with animation
  const spin = (spinnerType, category) => {
    setIsSpinning(prev => ({ ...prev, [spinnerType]: true }));
    
    // Simulate spinning with multiple rapid changes
    let spinCount = 0;
    const maxSpins = 10 + Math.floor(Math.random() * 10); // Random spin duration
    
    const spinInterval = setInterval(() => {
      setCurrentEmojis(prev => ({
        ...prev,
        [spinnerType]: getRandomEmoji(category)
      }));
      
      spinCount++;
      if (spinCount >= maxSpins) {
        clearInterval(spinInterval);
        setIsSpinning(prev => ({ ...prev, [spinnerType]: false }));
      }
    }, 100);
  };

  const SpinnerComponent = ({ title, spinnerType, category, currentEmoji, isCurrentlySpinning }) => (
    <div className="flex flex-col items-center bg-white rounded-lg shadow-lg p-4 min-w-[140px]">
      <h3 className="text-sm font-semibold text-gray-700 mb-3 text-center">{title}</h3>
      
      <div className={`text-6xl mb-2 transition-transform duration-150 ${
        isCurrentlySpinning ? 'animate-pulse scale-110' : ''
      }`}>
        {currentEmoji.emoji}
      </div>
      
      <div className="text-xs text-gray-600 text-center mb-3 h-8 flex items-center">
        {currentEmoji.label}
      </div>
      
      <button
        onClick={() => spin(spinnerType, category)}
        disabled={isCurrentlySpinning}
        className={`px-4 py-2 rounded-full text-white font-medium transition-all duration-200 ${
          isCurrentlySpinning 
            ? 'bg-gray-400 cursor-not-allowed' 
            : 'bg-blue-500 hover:bg-blue-600 hover:shadow-lg active:transform active:scale-95'
        }`}
      >
        {isCurrentlySpinning ? 'Spinning...' : 'Spin!'}
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-400 to-orange-400 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">🎲 Emoji Story Spinner 📖</h1>
          <p className="text-lg text-white opacity-90">Spin the emojis to create your story elements!</p>
        </header>
        
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <SpinnerComponent
            title="Character 1"
            spinnerType="character1"
            category="characters"
            currentEmoji={currentEmojis.character1}
            isCurrentlySpinning={isSpinning.character1}
          />
          
          <SpinnerComponent
            title="Character 2"
            spinnerType="character2"
            category="characters"
            currentEmoji={currentEmojis.character2}
            isCurrentlySpinning={isSpinning.character2}
          />
          
          <SpinnerComponent
            title="Setting"
            spinnerType="setting"
            category="settings"
            currentEmoji={currentEmojis.setting}
            isCurrentlySpinning={isSpinning.setting}
          />
          
          <SpinnerComponent
            title="Objects/Items"
            spinnerType="objects"
            category="objects"
            currentEmoji={currentEmojis.objects}
            isCurrentlySpinning={isSpinning.objects}
          />
          
          <SpinnerComponent
            title="Actions/Emotions"
            spinnerType="actions"
            category="actions"
            currentEmoji={currentEmojis.actions}
            isCurrentlySpinning={isSpinning.actions}
          />
        </div>
        
        {/* Story Elements Summary and Plot Diagram */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto mb-6">
          {/* Story Elements Summary */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Your Story Elements</h2>
            <div className="text-4xl space-x-2 mb-4">
              {currentEmojis.character1.emoji} + {currentEmojis.character2.emoji} + {currentEmojis.setting.emoji} + {currentEmojis.objects.emoji} + {currentEmojis.actions.emoji}
            </div>
            <p className="text-gray-600">
              Use these elements to write a story with a beginning, middle, and end!
            </p>
          </div>

          {/* Plot Diagram */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">📈 Story Plot Diagram</h2>
            <div className="relative">
              {/* Beginning */}
              <div className="mb-4 p-3 bg-green-100 rounded-lg border-l-4 border-green-500">
                <h3 className="font-semibold text-green-700 text-sm mb-1">BEGINNING</h3>
                <p className="text-sm text-gray-700">
                  Introduce your characters: {currentEmojis.character1.emoji} and {currentEmojis.character2.emoji}
                </p>
                <p className="text-sm text-gray-700">
                  Set the scene in: {currentEmojis.setting.emoji} {currentEmojis.setting.label}
                </p>
              </div>

              {/* Middle */}
              <div className="mb-4 p-3 bg-yellow-100 rounded-lg border-l-4 border-yellow-500">
                <h3 className="font-semibold text-yellow-700 text-sm mb-1">MIDDLE (Problem/Action)</h3>
                <p className="text-sm text-gray-700">
                  Something happens with: {currentEmojis.objects.emoji} {currentEmojis.objects.label}
                </p>
                <p className="text-sm text-gray-700">
                  The characters experience: {currentEmojis.actions.emoji} {currentEmojis.actions.label}
                </p>
              </div>

              {/* End */}
              <div className="p-3 bg-blue-100 rounded-lg border-l-4 border-blue-500">
                <h3 className="font-semibold text-blue-700 text-sm mb-1">END (Resolution)</h3>
                <p className="text-sm text-gray-700">
                  How does your story end? What happens to {currentEmojis.character1.emoji} and {currentEmojis.character2.emoji}?
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Word Bank */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">💡 Word Bank for Your Story</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              
              {/* Character 1 Words */}
              <div className="bg-purple-50 p-3 rounded-lg">
                <h3 className="font-semibold text-purple-700 text-sm mb-2">
                  {currentEmojis.character1.emoji} Character 1 Words
                </h3>
                <div className="text-xs text-gray-700 space-y-1">
                  {getCharacterWords(currentEmojis.character1.label).map((word, index) => (
                    <div key={index} className="bg-white px-2 py-1 rounded">{word}</div>
                  ))}
                </div>
              </div>

              {/* Character 2 Words */}
              <div className="bg-purple-50 p-3 rounded-lg">
                <h3 className="font-semibold text-purple-700 text-sm mb-2">
                  {currentEmojis.character2.emoji} Character 2 Words
                </h3>
                <div className="text-xs text-gray-700 space-y-1">
                  {getCharacterWords(currentEmojis.character2.label).map((word, index) => (
                    <div key={index} className="bg-white px-2 py-1 rounded">{word}</div>
                  ))}
                </div>
              </div>

              {/* Setting Words */}
              <div className="bg-green-50 p-3 rounded-lg">
                <h3 className="font-semibold text-green-700 text-sm mb-2">
                  {currentEmojis.setting.emoji} Setting Words
                </h3>
                <div className="text-xs text-gray-700 space-y-1">
                  {getSettingWords(currentEmojis.setting.label).map((word, index) => (
                    <div key={index} className="bg-white px-2 py-1 rounded">{word}</div>
                  ))}
                </div>
              </div>

              {/* Object Words */}
              <div className="bg-orange-50 p-3 rounded-lg">
                <h3 className="font-semibold text-orange-700 text-sm mb-2">
                  {currentEmojis.objects.emoji} Object Words
                </h3>
                <div className="text-xs text-gray-700 space-y-1">
                  {getObjectWords(currentEmojis.objects.label).map((word, index) => (
                    <div key={index} className="bg-white px-2 py-1 rounded">{word}</div>
                  ))}
                </div>
              </div>

              {/* Action/Emotion Words */}
              <div className="bg-pink-50 p-3 rounded-lg">
                <h3 className="font-semibold text-pink-700 text-sm mb-2">
                  {currentEmojis.actions.emoji} Action/Feeling Words
                </h3>
                <div className="text-xs text-gray-700 space-y-1">
                  {getActionWords(currentEmojis.actions.label).map((word, index) => (
                    <div key={index} className="bg-white px-2 py-1 rounded">{word}</div>
                  ))}
                </div>
              </div>

            </div>
            
            {/* Transition Words */}
            <div className="mt-4 bg-gray-50 p-3 rounded-lg">
              <h3 className="font-semibold text-gray-700 text-sm mb-2">🔗 Connecting Words</h3>
              <div className="text-xs text-gray-600 flex flex-wrap gap-2">
                {['First', 'Then', 'Next', 'Suddenly', 'Meanwhile', 'Finally', 'After that', 'Later', 'Because', 'However', 'Therefore', 'In the end'].map((word, index) => (
                  <span key={index} className="bg-white px-2 py-1 rounded border">{word}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmojiStorySpinner;
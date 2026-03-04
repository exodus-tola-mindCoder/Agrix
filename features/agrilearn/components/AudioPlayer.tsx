import { Audio } from 'expo-av';
import { Pause, Play, RotateCcw, RotateCw, Volume2 } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

interface AudioPlayerProps {
  audioUrl: string;
  title?: string;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({
  audioUrl,
  title,
}) => {
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [status, setStatus] = useState<any>({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    return sound
      ? () => {
          sound.unloadAsync();
        }
      : undefined;
  }, [sound]);

  const loadAudio = async () => {
    try {
      setIsLoading(true);
      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: audioUrl },
        { shouldPlay: false },
        onPlaybackStatusUpdate
      );
      setSound(newSound);
    } catch (error) {
      console.error('Error loading audio:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const onPlaybackStatusUpdate = (status: any) => {
    setStatus(status);
  };

  const handlePlayPause = async () => {
    if (!sound) {
      await loadAudio();
      return;
    }

    if (status.isPlaying) {
      await sound.pauseAsync();
    } else {
      await sound.playAsync();
    }
  };

  const handleSeek = async (seconds: number) => {
    if (!sound || !status.durationMillis) return;
    
    const newPosition = Math.max(
      0,
      Math.min(
        status.durationMillis,
        (status.positionMillis || 0) + seconds * 1000
      )
    );
    
    await sound.setPositionAsync(newPosition);
  };

  const formatTime = (milliseconds: number): string => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <View style={styles.container}>
      {title && (
        <Text style={styles.title}>{title}</Text>
      )}
      
      <View style={styles.playerContainer}>
        <View style={styles.audioIcon}>
          <Volume2 size={48} color="#2E7D32" />
        </View>
        
        <View style={styles.controls}>
          <TouchableOpacity
            style={styles.controlButton}
            onPress={() => handleSeek(-10)}
            disabled={!sound}
          >
            <RotateCcw size={20} color={sound ? "#2E7D32" : "#ccc"} />
            <Text style={[styles.seekText, !sound && styles.disabledText]}>10s</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.playButton, isLoading && styles.disabledButton]}
            onPress={handlePlayPause}
            disabled={isLoading}
          >
            {isLoading ? (
              <Text style={styles.loadingText}>...</Text>
            ) : status.isPlaying ? (
              <Pause size={32} color="#fff" />
            ) : (
              <Play size={32} color="#fff" />
            )}
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.controlButton}
            onPress={() => handleSeek(10)}
            disabled={!sound}
          >
            <RotateCw size={20} color={sound ? "#2E7D32" : "#ccc"} />
            <Text style={[styles.seekText, !sound && styles.disabledText]}>10s</Text>
          </TouchableOpacity>
        </View>
        
        {status.durationMillis && (
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${
                      ((status.positionMillis || 0) / status.durationMillis) * 100
                    }%`,
                  },
                ]}
              />
            </View>
            <View style={styles.timeContainer}>
              <Text style={styles.timeText}>
                {formatTime(status.positionMillis || 0)}
              </Text>
              <Text style={styles.timeText}>
                {formatTime(status.durationMillis)}
              </Text>
            </View>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
  },
  playerContainer: {
    alignItems: 'center',
  },
  audioIcon: {
    backgroundColor: '#E8F5E8',
    borderRadius: 50,
    padding: 20,
    marginBottom: 20,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    marginBottom: 20,
  },
  controlButton: {
    alignItems: 'center',
    padding: 8,
  },
  seekText: {
    fontSize: 10,
    color: '#2E7D32',
    marginTop: 2,
  },
  disabledText: {
    color: '#ccc',
  },
  playButton: {
    backgroundColor: '#2E7D32',
    borderRadius: 30,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabledButton: {
    backgroundColor: '#ccc',
  },
  loadingText: {
    color: '#fff',
    fontSize: 16,
  },
  progressContainer: {
    width: '100%',
  },
  progressBar: {
    height: 4,
    backgroundColor: '#E0E0E0',
    borderRadius: 2,
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#2E7D32',
    borderRadius: 2,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeText: {
    fontSize: 12,
    color: '#666',
  },
});
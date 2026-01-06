import { Test, TestingModule } from '@nestjs/testing';
import { TweetsService } from './tweets.service';

describe('TweetsService', () => {
  let service: TweetsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TweetsService],
    }).compile();

    service = module.get<TweetsService>(TweetsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('createTweet', () => {
    it('should create tweet', () => {
      // Arrange
      service.tweets = [];
      const payload = 'This is my tweet';

      // Act
      const tweet = service.createTweet(payload);

      // Assert
      expect(tweet).toBe(payload);
      expect(service.tweets).toHaveLength(1);
    });

    it('should prevent tweets created which are over 100 characters', () => {
      // Arrange
      const payload =
        'This is a long tweet over 100 characters This is a long tweet over 100 characters This is a long t...';

      // Act
      const tweet = () => {
        return service.createTweet(payload);
      };

      // Assert
      expect(tweet).toThrowError();
    });
  });

  describe('updateTweet', () => {
    // Updated tweet

    it('It should be updated normally', () => {
      service.tweets = ['Hello Tweet'];
      const id = 0;
      const tweet = service.updateTweet('Goodbye Tweet', id);
      expect(tweet).toBe('Goodbye Tweet');
      expect(service.tweets[id]).toBe('Goodbye Tweet');
    });

    // Tweet deos not exist
    it('throw an error if the tweet does not exeist', () => {
      service.tweets = ['Hello Tweet'];
      const tweet = () => service.updateTweet('goodbye world', 1);

      // expect(tweet).toThrowError();
      expect(tweet).toThrow('This Tweet does not exist');
    });

    // Tweet is too long
    it('', () => {
      service.tweets = ['Regular tweet'];
      const payload = 'a'.repeat(101);
      const tweet = () => {
        return service.createTweet(payload);
      };
      expect(tweet).toThrow('Tweet too long');
    });
  });

describe('deleteTweet', () => {
  it('should delete and return tweet', () => {
    // 1. Arrange
    service.tweets = ['hello world'];
    const id = 0;

    // 2. Act
    const result = service.deleteTweet(id);

    // 3. Assert
    // Check return value (splice returns an array of deleted items)
    expect(result).toEqual(['hello world']);
    expect(result[0]).toBe('hello world');
    
    // Check that the array is actually empty
    expect(service.tweets).toHaveLength(0);
    expect(service.tweets[id]).toBeUndefined();
  });

  it('should throw an error if the tweet does not exist', () => {
    // 1. Arrange
    service.tweets = ['hello world'];

    // 2. Act
    // We wrap the call in a function to let Jest catch the error
    const action = () => service.deleteTweet(1);

    // 3. Assert
    // Use .toThrow() instead of the deprecated .toThrowError()
    expect(action).toThrow('This Tweet does not exist');
  });
});

});

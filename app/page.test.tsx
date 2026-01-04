import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Home from './page';

describe('TODOリストアプリケーション', () => {
  describe('初期表示', () => {
    it('タイトルが正しく表示される', () => {
      render(<Home />);
      expect(screen.getByRole('heading', { name: 'TODOリスト' })).toBeInTheDocument();
    });

    it('入力フィールドとボタンが表示される', () => {
      render(<Home />);
      expect(screen.getByPlaceholderText('新しいタスクを入力...')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: '追加' })).toBeInTheDocument();
    });

    it('タスクが0件の場合、空メッセージが表示される', () => {
      render(<Home />);
      expect(screen.getByText('タスクがありません。新しいタスクを追加してください。')).toBeInTheDocument();
    });

    it('統計情報が表示されない', () => {
      render(<Home />);
      expect(screen.queryByText(/全体:/)).not.toBeInTheDocument();
    });
  });

  describe('タスクの追加機能', () => {
    it('入力フィールドにテキストを入力して追加ボタンをクリックするとタスクが追加される', async () => {
      const user = userEvent.setup();
      render(<Home />);

      const input = screen.getByPlaceholderText('新しいタスクを入力...');
      const addButton = screen.getByRole('button', { name: '追加' });

      await user.type(input, '買い物をする');
      await user.click(addButton);

      expect(screen.getByText('買い物をする')).toBeInTheDocument();
    });

    it('複数のタスクを追加できる', async () => {
      const user = userEvent.setup();
      render(<Home />);

      const input = screen.getByPlaceholderText('新しいタスクを入力...');
      const addButton = screen.getByRole('button', { name: '追加' });

      await user.type(input, 'タスク1');
      await user.click(addButton);

      await user.type(input, 'タスク2');
      await user.click(addButton);

      await user.type(input, 'タスク3');
      await user.click(addButton);

      expect(screen.getByText('タスク1')).toBeInTheDocument();
      expect(screen.getByText('タスク2')).toBeInTheDocument();
      expect(screen.getByText('タスク3')).toBeInTheDocument();
    });

    it('Enterキーを押すとタスクが追加される', async () => {
      const user = userEvent.setup();
      render(<Home />);

      const input = screen.getByPlaceholderText('新しいタスクを入力...');

      await user.type(input, 'Enterキーでタスク追加');
      await user.keyboard('{Enter}');

      expect(screen.getByText('Enterキーでタスク追加')).toBeInTheDocument();
    });

    it('タスク追加後、入力フィールドがクリアされる', async () => {
      const user = userEvent.setup();
      render(<Home />);

      const input = screen.getByPlaceholderText('新しいタスクを入力...') as HTMLInputElement;
      const addButton = screen.getByRole('button', { name: '追加' });

      await user.type(input, 'テストタスク');
      await user.click(addButton);

      expect(input.value).toBe('');
    });

    it('空の入力では何も追加されない', async () => {
      const user = userEvent.setup();
      render(<Home />);

      const addButton = screen.getByRole('button', { name: '追加' });

      await user.click(addButton);

      expect(screen.queryByText(/全体:/)).not.toBeInTheDocument();
      expect(screen.getByText('タスクがありません。新しいタスクを追加してください。')).toBeInTheDocument();
    });

    it('空白のみの入力では何も追加されない', async () => {
      const user = userEvent.setup();
      render(<Home />);

      const input = screen.getByPlaceholderText('新しいタスクを入力...');
      const addButton = screen.getByRole('button', { name: '追加' });

      await user.type(input, '   ');
      await user.click(addButton);

      expect(screen.getByText('タスクがありません。新しいタスクを追加してください。')).toBeInTheDocument();
    });
  });

  describe('タスクの完了機能', () => {
    it('チェックボックスをクリックするとタスクが完了状態になる', async () => {
      const user = userEvent.setup();
      render(<Home />);

      const input = screen.getByPlaceholderText('新しいタスクを入力...');
      await user.type(input, '完了テスト');
      await user.keyboard('{Enter}');

      const checkbox = screen.getByRole('checkbox');
      await user.click(checkbox);

      const taskText = screen.getByText('完了テスト');
      expect(taskText).toHaveClass('line-through');
    });

    it('完了状態のタスクを再度クリックすると未完了に戻る', async () => {
      const user = userEvent.setup();
      render(<Home />);

      const input = screen.getByPlaceholderText('新しいタスクを入力...');
      await user.type(input, 'トグルテスト');
      await user.keyboard('{Enter}');

      const checkbox = screen.getByRole('checkbox');

      await user.click(checkbox);
      let taskText = screen.getByText('トグルテスト');
      expect(taskText).toHaveClass('line-through');

      await user.click(checkbox);
      taskText = screen.getByText('トグルテスト');
      expect(taskText).not.toHaveClass('line-through');
    });

    it('複数のタスクを個別に完了/未完了切り替えできる', async () => {
      const user = userEvent.setup();
      render(<Home />);

      const input = screen.getByPlaceholderText('新しいタスクを入力...');

      await user.type(input, 'タスクA');
      await user.keyboard('{Enter}');
      await user.type(input, 'タスクB');
      await user.keyboard('{Enter}');

      const checkboxes = screen.getAllByRole('checkbox');

      await user.click(checkboxes[0]);

      const taskA = screen.getByText('タスクA');
      const taskB = screen.getByText('タスクB');

      expect(taskA).toHaveClass('line-through');
      expect(taskB).not.toHaveClass('line-through');
    });
  });

  describe('タスクの削除機能', () => {
    it('削除ボタンをクリックするとタスクが削除される', async () => {
      const user = userEvent.setup();
      render(<Home />);

      const input = screen.getByPlaceholderText('新しいタスクを入力...');
      await user.type(input, '削除テスト');
      await user.keyboard('{Enter}');

      expect(screen.getByText('削除テスト')).toBeInTheDocument();

      const deleteButton = screen.getByRole('button', { name: '削除' });
      await user.click(deleteButton);

      expect(screen.queryByText('削除テスト')).not.toBeInTheDocument();
    });

    it('複数のタスクから特定のタスクのみ削除できる', async () => {
      const user = userEvent.setup();
      render(<Home />);

      const input = screen.getByPlaceholderText('新しいタスクを入力...');

      await user.type(input, 'タスク1');
      await user.keyboard('{Enter}');
      await user.type(input, 'タスク2');
      await user.keyboard('{Enter}');
      await user.type(input, 'タスク3');
      await user.keyboard('{Enter}');

      const deleteButtons = screen.getAllByRole('button', { name: '削除' });
      await user.click(deleteButtons[1]);

      expect(screen.getByText('タスク1')).toBeInTheDocument();
      expect(screen.queryByText('タスク2')).not.toBeInTheDocument();
      expect(screen.getByText('タスク3')).toBeInTheDocument();
    });

    it('すべてのタスクを削除すると空メッセージが表示される', async () => {
      const user = userEvent.setup();
      render(<Home />);

      const input = screen.getByPlaceholderText('新しいタスクを入力...');
      await user.type(input, '一時的なタスク');
      await user.keyboard('{Enter}');

      const deleteButton = screen.getByRole('button', { name: '削除' });
      await user.click(deleteButton);

      expect(screen.getByText('タスクがありません。新しいタスクを追加してください。')).toBeInTheDocument();
    });
  });

  describe('統計情報の表示', () => {
    it('タスクが追加されると統計情報が表示される', async () => {
      const user = userEvent.setup();
      render(<Home />);

      const input = screen.getByPlaceholderText('新しいタスクを入力...');
      await user.type(input, 'タスク1');
      await user.keyboard('{Enter}');

      expect(screen.getByText(/全体: 1/)).toBeInTheDocument();
      expect(screen.getByText(/完了: 0/)).toBeInTheDocument();
      expect(screen.getByText(/未完了: 1/)).toBeInTheDocument();
    });

    it('完了タスクの数が正しくカウントされる', async () => {
      const user = userEvent.setup();
      render(<Home />);

      const input = screen.getByPlaceholderText('新しいタスクを入力...');

      await user.type(input, 'タスク1');
      await user.keyboard('{Enter}');
      await user.type(input, 'タスク2');
      await user.keyboard('{Enter}');
      await user.type(input, 'タスク3');
      await user.keyboard('{Enter}');

      const checkboxes = screen.getAllByRole('checkbox');
      await user.click(checkboxes[0]);
      await user.click(checkboxes[2]);

      expect(screen.getByText(/全体: 3/)).toBeInTheDocument();
      expect(screen.getByText(/完了: 2/)).toBeInTheDocument();
      expect(screen.getByText(/未完了: 1/)).toBeInTheDocument();
    });

    it('タスクを削除すると統計が更新される', async () => {
      const user = userEvent.setup();
      render(<Home />);

      const input = screen.getByPlaceholderText('新しいタスクを入力...');

      await user.type(input, 'タスク1');
      await user.keyboard('{Enter}');
      await user.type(input, 'タスク2');
      await user.keyboard('{Enter}');

      expect(screen.getByText(/全体: 2/)).toBeInTheDocument();

      const deleteButtons = screen.getAllByRole('button', { name: '削除' });
      await user.click(deleteButtons[0]);

      expect(screen.getByText(/全体: 1/)).toBeInTheDocument();
    });
  });

  describe('統合シナリオテスト', () => {
    it('タスクの追加、完了、削除の一連の操作が正常に動作する', async () => {
      const user = userEvent.setup();
      render(<Home />);

      const input = screen.getByPlaceholderText('新しいタスクを入力...');

      // 3つのタスクを追加
      await user.type(input, '朝食を作る');
      await user.keyboard('{Enter}');
      await user.type(input, '買い物に行く');
      await user.keyboard('{Enter}');
      await user.type(input, '掃除をする');
      await user.keyboard('{Enter}');

      // 統計を確認
      expect(screen.getByText(/全体: 3/)).toBeInTheDocument();
      expect(screen.getByText(/未完了: 3/)).toBeInTheDocument();

      // 最初のタスクを完了
      const checkboxes = screen.getAllByRole('checkbox');
      await user.click(checkboxes[0]);

      expect(screen.getByText(/完了: 1/)).toBeInTheDocument();
      expect(screen.getByText(/未完了: 2/)).toBeInTheDocument();

      // 2番目のタスクを削除
      const deleteButtons = screen.getAllByRole('button', { name: '削除' });
      await user.click(deleteButtons[1]);

      expect(screen.queryByText('買い物に行く')).not.toBeInTheDocument();
      expect(screen.getByText(/全体: 2/)).toBeInTheDocument();

      // 残りのタスクを確認
      expect(screen.getByText('朝食を作る')).toBeInTheDocument();
      expect(screen.getByText('掃除をする')).toBeInTheDocument();
    });
  });
});

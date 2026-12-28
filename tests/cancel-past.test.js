import assert from 'node:assert/strict';
import {after, before, test} from 'node:test';
import {startTestServer} from './support/app-server.js';

let app;
before(async () => { app = await startTestServer(); });
after(async () => { await app.stop(); });

test('T1: hủy lịch trong tương lai thì được', async () => {
  const booked = await app.book({date: '2099-05-01', title: 'Họp tương lai'});
  assert.equal(booked.status, 201);

  const target = (await app.listBookings()).find((b) => b.title === 'Họp tương lai');
  const cancelled = await app.api(`/api/bookings/${target.id}/cancel`, 'PATCH', {scope: 'single'});
  assert.equal(cancelled.status, 200);

  const found = (await app.listBookings()).find((b) => b.id === target.id);
  assert.equal(found.status, 'cancelled');
});

test('T2: hủy lịch đã bắt đầu hoặc đã qua thì bị từ chối (409), lịch vẫn Đã đặt', async () => {
  const booked = await app.book({date: '2000-01-01', title: 'Họp đã qua'});
  assert.equal(booked.status, 201);

  const target = (await app.listBookings()).find((b) => b.title === 'Họp đã qua');
  const cancelled = await app.api(`/api/bookings/${target.id}/cancel`, 'PATCH', {scope: 'single'});
  assert.equal(cancelled.status, 409);

  const found = (await app.listBookings()).find((b) => b.id === target.id);
  assert.equal(found.status, 'booked');
});

test('T3: Hủy các buổi còn lại chỉ hủy những buổi chưa bắt đầu', async () => {
  const series = await app.book({
    roomId: 2,
    date: '2000-01-01',
    title: 'Họp lặp quá khứ',
    repeatWeekly: true,
    weeks: 2,
  });
  assert.equal(series.status, 201);

  const seriesItems = (await app.listBookings()).filter((b) => b.title === 'Họp lặp quá khứ');
  const cancelled = await app.api(`/api/bookings/${seriesItems[0].id}/cancel`, 'PATCH', {scope: 'series'});
  assert.equal(cancelled.status, 409);

  const afterItems = (await app.listBookings()).filter((b) => b.title === 'Họp lặp quá khứ');
  assert.equal(afterItems.every((b) => b.status === 'booked'), true);
});
